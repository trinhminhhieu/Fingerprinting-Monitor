const MAX_SCRIPTS_TO_SHOW = 3,
  setDOMInfo = (e) => {
    if (!e || !e.extension_score) {
      console.log("No extension_score data received");
      return;
    }
    try {
      var t = JSON.parse(e.extension_score);
    } catch (error) {
      console.log("Error parsing extension_score:", error);
      return;
    }
    1 == t.url.startsWith("file")
      ? ((nameoffile = t.url.split("/").slice(-1)),
        (document.getElementById("url").innerText = nameoffile))
      : (document.getElementById("url").innerText = t.url
          .split("/")
          .slice(2, 3)
          .join("/")),
      (document.getElementById("coverage").innerText = t.coverage_entities),
      (document.getElementById("categories").innerText = t.coverage_categories),
      (document.getElementById("aggressive_coverage").innerText =
        t.aggressive_coverage),
      (fingerprint_categories = t.fingerprint_categories.replace(/_/g, " ")),
      (fingerprint_categories = fingerprint_categories.replace(
        "App name",
        "Browser vendor"
      )),
      (fingerprint_categories = fingerprint_categories.replace(
        "Oscpu",
        "Operating system"
      )),
      (fingerprint_categories = fingerprint_categories.replace(
        "Cpu Class",
        "CPU class"
      )),
      (fingerprint_categories = fingerprint_categories.replace(
        "Online",
        "Online status"
      )),
      (fingerprint_categories = fingerprint_categories.replace(
        "Audio Video formats",
        "Audio and video formats"
      )),
      (fingerprint_categories = fingerprint_categories.replace(
        "Hardware concurrency",
        "CPU concurrency"
      )),
      (fingerprint_categories_list = fingerprint_categories.split(";")),
      (aggrocalls = []),
      (naggrocalls = []);
    for (var r = 0; r < fingerprint_categories_list.length; r++)
      (item = fingerprint_categories_list[r]),
        "" != item &&
          ([
            "Canvas",
            "JS fonts",
            "List of plugins",
            "WebGL",
            "Webdriver",
            "Audio and video formats",
            "Audio",
            "Media devices",
            "Frequency analyzer",
            "Geolocation",
            "Connection",
            "App version",
            "Permissions",
            "Product sub",
            "Operating system",
            "Battery status",
            "Device memory",
            "CPU concurrency",
          ].includes(item)
            ? aggrocalls.push(item)
            : naggrocalls.push(item));
    (fingerprint_categories_text = ""),
      (fingerprint_categories_aggro_text = ""),
      naggrocalls.length > 0 &&
        (fingerprint_categories_text =
          "<li>" + naggrocalls.join("</li><li>") + "</li>"),
      aggrocalls.length > 0 &&
        (fingerprint_categories_aggro_text =
          "<li>" + aggrocalls.join("</li><li>") + "</li>"),
      (document.getElementById("fingerprint_categories").innerHTML =
        fingerprint_categories_text),
      (document.getElementById("fingerprint_categories_aggro").innerHTML =
        fingerprint_categories_aggro_text);
  };
var old_data = "";
const setScriptInfo = (e) => {
  if (!e || !e.script_origins_internal) {
    console.log("No script_origins_internal data received");
    return;
  }
  try {
    var t = JSON.parse(e.script_origins_internal);
  } catch (error) {
    console.log("Error parsing script_origins_internal:", error);
    return;
  }
  (document.getElementById("fingerprint_scripts").innerHTML = ""),
    (script_counter = 0),
    Object.keys(t)
      .sort(function (e, r) {
        return t[e].unique_categories.length - t[r].unique_categories.length;
      })
      .reverse()
      .forEach(function (e, r) {
        if (!(script_counter > 2)) {
          (script_calls_cnt = t[e].fingerprint.length),
            (script_fp = t[e].fingerprint.join(";")),
            (script_score = t[e].unique_categories.length),
            (fixed_url = e),
            e.includes("?") && (fixed_url = e.split("?")[0]),
            (url = new URL(fixed_url)),
            (filename = url.pathname.replace(/^.*[\\\/]/, "")),
            filename.includes(".js") || (filename = url.pathname);
          var n = document.createElement("a");
          n.setAttribute("href", e),
            n.setAttribute("target", "_blank"),
            (textnode = url.hostname + filename),
            textnode.length > 36 &&
              (textnode = textnode.substring(0, 36) + "..."),
            n.appendChild(document.createTextNode(textnode)),
            (table_row = '<tr style="line-height: 8px;">'),
            (table_row +=
              '<td style="border-bottom: 0px;">' + script_score + "</td>"),
            (table_row +=
              '<td style="border-bottom: 0px;">' + n.outerHTML + "</td>"),
            (table_row += "</tr>"),
            (document.getElementById("fingerprint_scripts").innerHTML +=
              table_row),
            script_counter++;
        }
      });
};
window.addEventListener("DOMContentLoaded", () => {
  console.log("DOM Content loaded");
  
  // Setup spoof controls
  setupSpoofControls();
  setInterval(function () {
    chrome.tabs.query({ active: !0, currentWindow: !0 }, (tabs) => {
      if (tabs && tabs.length > 0) {
        chrome.tabs.sendMessage(
          tabs[0].id,
          { from: "popup", subject: "DOMInfo" },
          (response) => {
            if (chrome.runtime.lastError) {
              console.log(
                "Error sending DOMInfo message:",
                chrome.runtime.lastError.message
              );
              document.getElementById("url").innerText = "no page loaded";
              return;
            }
            setDOMInfo(response);
          }
        );
      }
    });
  }, 250),
    setInterval(function () {
      chrome.tabs.query({ active: !0, currentWindow: !0 }, (tabs) => {
        if (tabs && tabs.length > 0) {
          chrome.tabs.sendMessage(
            tabs[0].id,
            { from: "popup", subject: "ScriptInfo" },
            (response) => {
              if (chrome.runtime.lastError) {
                console.log(
                  "Error sending ScriptInfo message:",
                  chrome.runtime.lastError.message
                );
                return;
              }
              setScriptInfo(response);
            }
          );
        }
      });
    }, 500);
});

// Setup spoof controls
function setupSpoofControls() {
  const spoofCheckbox = document.getElementById('spoofEnabled');
  const switchButton = document.getElementById('switchProfile');
  const profileSpan = document.getElementById('currentProfile');
  
  // Load saved settings
  chrome.storage.local.get(['spoofEnabled'], (result) => {
    spoofCheckbox.checked = result.spoofEnabled !== false; // Default true
  });
  
  // Handle spoof toggle
  spoofCheckbox.addEventListener('change', (e) => {
    chrome.storage.local.set({ spoofEnabled: e.target.checked });
    
    // Send message to content script
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, {
          action: 'toggleSpoof',
          enabled: e.target.checked
        });
      }
    });
  });
  
  // Handle profile switch
  switchButton.addEventListener('click', () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, {
          action: 'switchProfile'
        }, (response) => {
          if (response && response.profile) {
            profileSpan.textContent = response.profile;
          }
        });
      }
    });
  });
  
  // Get current profile
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, {
        action: 'getCurrentProfile'
      }, (response) => {
        if (response && response.profile) {
          profileSpan.textContent = response.profile;
        } else {
          profileSpan.textContent = 'Not active';
        }
      });
    }
  });
}
