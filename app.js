// =========================================================
// Rent Manager - External Script (app.js)
// =========================================================
// In-memory data store with localStorage backup
    const STORAGE_KEY = 'rent_manager_data_en_v1';

    // Default sample data in Gujarati with Owner Profile & Partner Registry (v5.0)
    const defaultData = {
      "properties": [
            {
                  "id": "prop-1794154551493",
                  "name": "B18, Divya Shakti Society, Ground Floor",
                  "type": "House / Tenement",
                  "address": "B18, Divya Shakti Society, Surat",
                  "isPartnership": true,
                  "p1Name": "Jagdishbhai Dudhat",
                  "p1Share": 100,
                  "p2Name": "Vinubhai Dudhat",
                  "p2Share": 50
            },
            {
                  "id": "prop-1794154582424",
                  "name": "B19, Divya Shakti Society, Ground Floor",
                  "type": "House / Tenement",
                  "address": "B19, Divya Shakti Society, Ground Floor, Surat",
                  "isPartnership": true,
                  "p1Name": "Jagdishbhai Dudhat",
                  "p1Share": 50,
                  "p2Name": "Vinubhai Dudhat",
                  "p2Share": 50
            },
            {
                  "id": "prop-1794154743020",
                  "name": "B19, Divya Shakti Society, First Floor",
                  "type": "House / Tenement",
                  "address": "B19, Divya Shakti Society, First Floor, Surat",
                  "isPartnership": true,
                  "p1Name": "Jagdishbhai Dudhat",
                  "p1Share": 50,
                  "p2Name": "Vinubhai Dudhat",
                  "p2Share": 50
            },
            {
                  "id": "prop-1794154796711",
                  "name": "B19, Divya Shakti Society, Patravali Room",
                  "type": "House / Tenement",
                  "address": "B19, Divya Shakti Society, Patravali Room, Surat",
                  "isPartnership": true,
                  "p1Name": "Jagdishbhai Dudhat",
                  "p1Share": 50,
                  "p2Name": "Vinubhai Dudhat",
                  "p2Share": 50
            }
      ],
      "tenants": [
            {
                  "id": "ten-1794154916757",
                  "propertyId": "prop-1794154551493",
                  "name": "Pareshbhai Rakholiya",
                  "mobile": "9327424258",
                  "address": "Surat",
                  "rent": 14000,
                  "deposit": 28000,
                  "startDate": "2026-07-15",
                  "idProof": "",
                  "photo": ""
            },
            {
                  "id": "ten-1794155166215",
                  "propertyId": "prop-1794154582424",
                  "name": "Pavasiya Tirth",
                  "mobile": "9054096539",
                  "address": "Surat",
                  "rent": 10000,
                  "deposit": 20000,
                  "startDate": "2026-11-15",
                  "idProof": "",
                  "photo": ""
            },
            {
                  "id": "ten-1794155388780",
                  "propertyId": "prop-1794154743020",
                  "name": "Kanubhai Goswami",
                  "mobile": "9723265368",
                  "address": "Surat",
                  "rent": 7000,
                  "deposit": 15000,
                  "startDate": "2026-08-01",
                  "idProof": "",
                  "photo": ""
            },
            {
                  "id": "ten-1796109523048",
                  "propertyId": "prop-1794154796711",
                  "name": "Bavaji",
                  "mobile": "8000896306",
                  "address": "Surat",
                  "rent": 4000,
                  "deposit": 10000,
                  "startDate": "2026-08-01",
                  "idProof": "",
                  "photo": ""
            }
      ],
      "transactions": [
            {
                  "id": "tx-1796110019555",
                  "date": "2026-11-06",
                  "month": "2026-11",
                  "type": "expense",
                  "propertyId": "prop-1794154582424",
                  "tenantId": null,
                  "category": "Repairs",
                  "amount": 5000,
                  "p1Share": 2500,
                  "p2Share": 2500,
                  "paymentMode": "Cash",
                  "remarks": ""
            },
            {
                  "id": "tx-1796109700009",
                  "date": "2026-09-18",
                  "month": "2026-09",
                  "type": "expense",
                  "propertyId": "prop-1794154582424",
                  "tenantId": null,
                  "category": "Maintenance",
                  "amount": 9660,
                  "p1Share": 4830,
                  "p2Share": 4830,
                  "paymentMode": "Cash",
                  "remarks": ""
            },
            {
                  "id": "tx-1796109614952",
                  "date": "2026-11-10",
                  "month": "2026-10",
                  "type": "income",
                  "propertyId": "prop-1794154796711",
                  "tenantId": "ten-1796109523048",
                  "category": "Rent",
                  "amount": 4000,
                  "p1Share": 2000,
                  "p2Share": 2000,
                  "paymentMode": "Cash",
                  "remarks": ""
            },
            {
                  "id": "tx-1796109598968",
                  "date": "2026-10-10",
                  "month": "2026-09",
                  "type": "income",
                  "propertyId": "prop-1794154796711",
                  "tenantId": "ten-1796109523048",
                  "category": "Rent",
                  "amount": 4000,
                  "p1Share": 2000,
                  "p2Share": 2000,
                  "paymentMode": "Cash",
                  "remarks": ""
            },
            {
                  "id": "tx-1796109574856",
                  "date": "2026-09-10",
                  "month": "2026-08",
                  "type": "income",
                  "propertyId": "prop-1794154796711",
                  "tenantId": "ten-1796109523048",
                  "category": "Rent",
                  "amount": 4000,
                  "p1Share": 2000,
                  "p2Share": 2000,
                  "paymentMode": "Cash",
                  "remarks": ""
            },
            {
                  "id": "tx-1796109406375",
                  "date": "2026-11-10",
                  "month": "2026-10",
                  "type": "income",
                  "propertyId": "prop-1794154743020",
                  "tenantId": "ten-1794155388780",
                  "category": "Rent",
                  "amount": 7000,
                  "p1Share": 3500,
                  "p2Share": 3500,
                  "paymentMode": "Cash",
                  "remarks": ""
            },
            {
                  "id": "tx-1796109386231",
                  "date": "2026-10-10",
                  "month": "2026-09",
                  "type": "income",
                  "propertyId": "prop-1794154743020",
                  "tenantId": "ten-1794155388780",
                  "category": "Rent",
                  "amount": 7000,
                  "p1Share": 3500,
                  "p2Share": 3500,
                  "paymentMode": "Cash",
                  "remarks": ""
            },
            {
                  "id": "tx-1796109342311",
                  "date": "2026-09-10",
                  "month": "2026-08",
                  "type": "income",
                  "propertyId": "prop-1794154743020",
                  "tenantId": "ten-1794155388780",
                  "category": "Rent",
                  "amount": 7000,
                  "p1Share": 3500,
                  "p2Share": 3500,
                  "paymentMode": "Cash",
                  "remarks": ""
            },
            {
                  "id": "tx-1794156792976",
                  "date": "2026-09-10",
                  "month": "2026-08",
                  "type": "income",
                  "propertyId": "prop-1794154582424",
                  "tenantId": "ten-1794155166215",
                  "category": "Rent",
                  "amount": 10000,
                  "p1Share": 5000,
                  "p2Share": 5000,
                  "paymentMode": "UPI / GPay / Paytm",
                  "remarks": ""
            },
            {
                  "id": "tx-1794156106101",
                  "date": "2026-11-08",
                  "month": "2026-08",
                  "type": "expense",
                  "propertyId": "prop-1794154551493",
                  "tenantId": null,
                  "category": "Maintenance",
                  "amount": 5800,
                  "p1Share": 5800,
                  "p2Share": 0,
                  "paymentMode": "UPI / GPay / Paytm",
                  "remarks": ""
            },
            {
                  "id": "tx-1794155892259",
                  "date": "2026-11-05",
                  "month": "2026-10",
                  "type": "income",
                  "propertyId": "prop-1794154551493",
                  "tenantId": "ten-1794154916757",
                  "category": "Rent",
                  "amount": 14000,
                  "p1Share": 14000,
                  "p2Share": 0,
                  "paymentMode": "UPI / GPay / Paytm",
                  "remarks": ""
            },
            {
                  "id": "tx-1794155743740",
                  "date": "2026-10-07",
                  "month": "2026-09",
                  "type": "income",
                  "propertyId": "prop-1794154551493",
                  "tenantId": "ten-1794154916757",
                  "category": "Rent",
                  "amount": 14000,
                  "p1Share": 14000,
                  "p2Share": 0,
                  "paymentMode": "UPI / GPay / Paytm",
                  "remarks": ""
            },
            {
                  "id": "tx-1794155661516",
                  "date": "2026-09-18",
                  "month": "2026-08",
                  "type": "income",
                  "propertyId": "prop-1794154551493",
                  "tenantId": "ten-1794154916757",
                  "category": "Rent",
                  "amount": 14000,
                  "p1Share": 14000,
                  "p2Share": 0,
                  "paymentMode": "UPI / GPay / Paytm",
                  "remarks": ""
            },
            {
                  "id": "tx-1794155498734",
                  "date": "2026-08-05",
                  "month": "2026-07",
                  "type": "income",
                  "propertyId": "prop-1794154551493",
                  "tenantId": "ten-1794154916757",
                  "category": "Rent",
                  "amount": 7000,
                  "p1Share": 7000,
                  "p2Share": 0,
                  "paymentMode": "UPI / GPay / Paytm",
                  "remarks": "Online"
            }
      ],
      "settings": {
            "googleSheetUrl": ""
      },
      "partners": [
            {
                  "id": "part-1794153854523",
                  "name": "Jagdishbhai Dudhat",
                  "mobile": "9723339384"
            },
            {
                  "id": "part-1794153877531",
                  "name": "Vinubhai Dudhat",
                  "mobile": "9979112763"
            }
      ],
      "owner": {
            "name": "Jagdishbhai Dudhat",
            "mobile": "9723339384"
      }
};

    let appData = { ...defaultData };
    let chartInstance = null;

    const GH_CONFIG_KEY = 'rent_manager_gh_config_v1';
    const DEFAULT_GH_TOKEN = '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';
    const DEFAULT_GH_REPO = 'Rent-Management-Software';

    function getGitHubConfig() {
      let autoOwner = 'hemal43';
      let autoRepo = DEFAULT_GH_REPO;
      try {
        if (window.location.hostname.endsWith('github.io')) {
          autoOwner = window.location.hostname.split('.')[0] || 'hemal43';
          const parts = window.location.pathname.split('/').filter(Boolean);
          if (parts.length > 0) autoRepo = parts[0];
        }
      } catch (e) {}

      try {
        const raw = localStorage.getItem(GH_CONFIG_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          return {
            owner: parsed.owner || autoOwner,
            repo: parsed.repo || autoRepo,
            branch: parsed.branch || 'main',
            path: parsed.path || 'data.json',
            token: (parsed.token && parsed.token.trim()) ? parsed.token.trim() : DEFAULT_GH_TOKEN
          };
        }
      } catch (e) {}

      return { owner: autoOwner, repo: autoRepo, branch: 'main', path: 'data.json', token: DEFAULT_GH_TOKEN };
    }

    function updateGitHubBadge(connected) {
      const badge = document.getElementById('github-status-badge');
      if (!badge) return;
      if (connected) {
        badge.textContent = 'GitHub Connected';
        badge.className = 'text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-300 whitespace-nowrap';
      } else {
        badge.textContent = 'Not Connected';
        badge.className = 'text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200 whitespace-nowrap';
      }
    }

    function utf8ToBase64(str) {
      const bytes = new TextEncoder().encode(str);
      let bin = '';
      bytes.forEach(b => { bin += String.fromCharCode(b); });
      return btoa(bin);
    }

    function base64ToUtf8(b64) {
      const bin = atob(b64.replace(/\n/g, ''));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder().decode(bytes);
    }

    // Load data directly from GitHub API (if configured) or ./data.json (NO localStorage for data)
    async function loadData() {
      const cfg = getGitHubConfig();
      const ghOwnerInput = document.getElementById('gh-owner');
      const ghRepoInput = document.getElementById('gh-repo');
      const ghBranchInput = document.getElementById('gh-branch');
      const ghPathInput = document.getElementById('gh-path');
      const ghTokenInput = document.getElementById('gh-token');

      if (ghOwnerInput && cfg.owner) ghOwnerInput.value = cfg.owner;
      if (ghRepoInput && cfg.repo) ghRepoInput.value = cfg.repo;
      if (ghBranchInput && cfg.branch) ghBranchInput.value = cfg.branch;
      if (ghPathInput && cfg.path) ghPathInput.value = cfg.path;
      if (ghTokenInput && cfg.token) ghTokenInput.value = cfg.token;

      let loaded = false;

      // 1. If GitHub token & repo are configured, fetch live from GitHub API (bypasses CDN cache!)
      if (cfg.owner && cfg.repo && cfg.token) {
        try {
          const apiUrl = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/${cfg.path || 'data.json'}?ref=${cfg.branch || 'main'}&t=${Date.now()}`;
          const resp = await fetch(apiUrl, {
            headers: {
              'Authorization': `Bearer ${cfg.token}`,
              'Accept': 'application/vnd.github.v3+json'
            },
            cache: 'no-store'
          });
          if (resp.ok) {
            const fileInfo = await resp.json();
            if (fileInfo && fileInfo.content) {
              const decoded = JSON.parse(base64ToUtf8(fileInfo.content));
              if (decoded && Array.isArray(decoded.properties)) {
                appData = decoded;
                loaded = true;
                updateGitHubBadge(true);
              }
            }
          }
        } catch (err) {
          console.warn('GitHub API load failed:', err);
        }
      }

      // 2. Otherwise fetch ./data.json directly from the hosted server (always fresh, no localStorage)
      if (!loaded) {
        try {
          const resp = await fetch('./data.json?t=' + Date.now(), { cache: 'no-store' });
          if (resp.ok) {
            const externalJson = await resp.json();
            if (externalJson && Array.isArray(externalJson.properties)) {
              appData = externalJson;
              loaded = true;
            }
          }
        } catch (fetchErr) {
          // Fallback to embedded defaultData when running via file:// or Canvas
        }
        updateGitHubBadge(Boolean(cfg.owner && cfg.repo && cfg.token));
      }

      syncPartnersWithProperties();
      populatePartnerDropdowns();
      if (document.getElementById('entry-property')) setupEntryFormDefaults();
      if (document.getElementById('dash-recent-list')) renderDashboard();
      if (document.getElementById('all-entries-list')) renderAllEntries();
      if (document.getElementById('properties-card-list')) renderProperties();
      if (document.getElementById('tenants-card-list')) renderTenants();
      if (document.getElementById('partners-card-list')) renderPartners();
      if (document.getElementById('annual-summary-chart')) renderReports();
      if (document.getElementById('stat-props-count')) {
        document.getElementById('stat-props-count').textContent = appData.properties.length;
        document.getElementById('stat-tenants-count').textContent = appData.tenants.length;
        document.getElementById('stat-txs-count').textContent = appData.transactions.length;
        document.getElementById('stat-partners-count').textContent = (appData.partners || []).length;
      }
    }

    let ghSaveQueue = Promise.resolve();

    // Commit updated appData directly to GitHub data.json (no localStorage for data)
    function pushToGitHubDataJson(silentIfUnconfigured = false) {
      const cfg = getGitHubConfig();
      if (!cfg.owner || !cfg.repo || !cfg.token) {
        if (!silentIfUnconfigured) {
          showToast('Saved in session. Connect GitHub in Settings to update data.json permanently.', 'error');
        }
        return Promise.resolve(false);
      }

      ghSaveQueue = ghSaveQueue.then(async () => {
        const apiUrl = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/${cfg.path || 'data.json'}`;
        // 1. Get latest SHA of data.json
        let sha = undefined;
        try {
          const getResp = await fetch(`${apiUrl}?ref=${cfg.branch || 'main'}&t=${Date.now()}`, {
            headers: {
              'Authorization': `Bearer ${cfg.token}`,
              'Accept': 'application/vnd.github.v3+json'
            },
            cache: 'no-store'
          });
          if (getResp.ok) {
            const existing = await getResp.json();
            sha = existing.sha;
          }
        } catch (e) {}

        // 2. PUT updated data.json commit
        const jsonString = JSON.stringify(appData, null, 2);
        const bodyPayload = {
          message: `Update data.json via Rent Manager (${new Date().toISOString()})`,
          content: utf8ToBase64(jsonString),
          branch: cfg.branch || 'main'
        };
        if (sha) bodyPayload.sha = sha;

        const putResp = await fetch(apiUrl, {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${cfg.token}`,
            'Accept': 'application/vnd.github.v3+json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(bodyPayload)
        });

        if (putResp.ok) {
          updateGitHubBadge(true);
          showToast('data.json updated on GitHub!', 'success');
          return true;
        } else {
          const errJson = await putResp.json().catch(() => ({}));
          showToast('GitHub update failed: ' + (errJson.message || putResp.status), 'error');
          return false;
        }
      }).catch(err => {
        showToast('GitHub sync error: ' + err.message, 'error');
        return false;
      });

      return ghSaveQueue;
    }

    // Save handler: Directly pushes to GitHub data.json (no localStorage for data)
    function saveData() {
      return pushToGitHubDataJson(false);
    }

    window.saveAndTestGitHubConfig = async function(e) {
      if (e) e.preventDefault();
      const owner = document.getElementById('gh-owner').value.trim();
      const repo = document.getElementById('gh-repo').value.trim();
      const branch = document.getElementById('gh-branch').value.trim() || 'main';
      const path = document.getElementById('gh-path').value.trim() || 'data.json';
      const token = document.getElementById('gh-token').value.trim() || DEFAULT_GH_TOKEN;

      const cfg = { owner, repo, branch, path, token };
      try {
        localStorage.setItem(GH_CONFIG_KEY, JSON.stringify(cfg));
      } catch (err) {}

      showToast('Connecting to GitHub...', 'success');
      const ok = await pushToGitHubDataJson(false);
      if (ok) {
        updateGitHubBadge(true);
      }
    };

    window.syncNowToGitHub = function() {
      pushToGitHubDataJson(false);
    };

    // Helper: Toast notification
    function showToast(message, type = 'success') {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      toast.className = `px-4 py-3 rounded-xl shadow-lg text-xs font-bold text-white transition-all transform duration-300 pointer-events-auto flex items-center gap-2 ${
        type === 'success' ? 'bg-emerald-600' : 'bg-rose-600'
      }`;
      toast.innerHTML = `<span>${type === 'success' ? '✓' : '⚠️'}</span><span>${message}</span>`;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-10px)';
        setTimeout(() => toast.remove(), 300);
      }, 3000);
    }

    // Open & Close Hamburger Drawer Menu (v25.0)
    window.openDrawerMenu = function() {
      const drawer = document.getElementById('drawer-backdrop');
      if (drawer) drawer.classList.remove('hidden');
    };

    window.closeDrawerMenu = function() {
      const drawer = document.getElementById('drawer-backdrop');
      if (drawer) drawer.classList.add('hidden');
    };

    // Helper: Instant synchronous download of latest appData as data.json
    window.downloadDataJsonFile = function() {
      const jsonText = JSON.stringify(appData, null, 2);
      try {
        const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const dlAnchor = document.createElement('a');
        dlAnchor.href = url;
        dlAnchor.download = 'data.json';
        dlAnchor.style.display = 'none';
        document.body.appendChild(dlAnchor);
        dlAnchor.click();
        setTimeout(() => {
          dlAnchor.remove();
          URL.revokeObjectURL(url);
        }, 1000);
        closeDrawerMenu();
        showToast(`data.json exported (${appData.transactions.length} entries)!`, 'success');
      } catch (err) {
        // Fallback to data URI
        const dataStr = 'data:application/json;charset=utf-8,' + encodeURIComponent(jsonText);
        const dlAnchor = document.createElement('a');
        dlAnchor.href = dataStr;
        dlAnchor.download = 'data.json';
        document.body.appendChild(dlAnchor);
        dlAnchor.click();
        dlAnchor.remove();
        closeDrawerMenu();
        showToast(`data.json exported (${appData.transactions.length} entries)!`, 'success');
      }
    };

    // Helper: Copy JSON to clipboard as a backup option
    window.copyJsonToClipboard = function() {
      const jsonText = JSON.stringify(appData, null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(jsonText).then(() => {
          showToast('JSON data copied to clipboard!', 'success');
        }).catch(() => {
          fallbackCopyJson(jsonText);
        });
      } else {
        fallbackCopyJson(jsonText);
      }
    };

    function fallbackCopyJson(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('JSON data copied to clipboard!', 'success');
      } catch (e) {
        showToast('Copy failed. Please use Download JSON.', 'error');
      }
      ta.remove();
    }

    // Navigation Tab Switching (Updates Drawer Menu & Header Label)
    function switchTab(targetId) {
      document.querySelectorAll('main > section').forEach(sec => sec.classList.add('hidden'));
      const activeSec = document.getElementById(targetId);
      if (activeSec) activeSec.classList.remove('hidden');

      document.querySelectorAll('.nav-tab-btn').forEach(btn => {
        if (btn.getAttribute('data-target') === targetId) {
          btn.classList.add('bg-indigo-50', 'text-indigo-700', 'font-bold');
          btn.classList.remove('text-slate-700', 'font-semibold');

        } else {
          btn.classList.remove('bg-indigo-50', 'text-indigo-700', 'font-bold');
          btn.classList.add('text-slate-700', 'font-semibold');
        }
      });

      // Automatically close drawer menu when a tab is selected
      closeDrawerMenu();

      // Special re-renders when switching tabs
      if (targetId === 'tab-dashboard') renderDashboard();
      if (targetId === 'tab-properties') renderProperties();
      if (targetId === 'tab-tenants') renderTenants();
      if (targetId === 'tab-partners') renderPartners();
      if (targetId === 'tab-reports') renderReports();
      if (targetId === 'tab-settings') {
        const pCount = document.getElementById('stat-props-count');
        const tCount = document.getElementById('stat-tenants-count');
        const txCount = document.getElementById('stat-txs-count');
        const partCount = document.getElementById('stat-partners-count');
        if (pCount) pCount.textContent = appData.properties.length;
        if (tCount) tCount.textContent = appData.tenants.length;
        if (txCount) txCount.textContent = appData.transactions.length;
        if (partCount) partCount.textContent = (appData.partners || []).length;
      }
    }

    // Helper: Format Currency
    function fmt(num) {
      return '₹' + Number(num || 0).toLocaleString('en-IN');
    }

    // Get Current Local Month String (YYYY-MM)
    function getCurrentMonthStr() {
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, '0');
      return `${y}-${m}`;
    }

    // Auto-fill Entry Form on open
    function setupEntryFormDefaults() {
      const now = new Date();
      const dateStr = now.toISOString().slice(0, 10);
      const monthStr = getCurrentMonthStr();

      const dateInput = document.getElementById('entry-date');
      if (dateInput) dateInput.value = dateStr;

      const monthSelect = document.getElementById('entry-month');
      if (monthSelect) {
        // Ensure month option exists or add it
        let found = false;
        for (let opt of monthSelect.options) {
          if (opt.value === monthStr) {
            opt.selected = true;
            found = true;
            break;
          }
        }
        if (!found) {
          const opt = document.createElement('option');
          opt.value = monthStr;
          opt.textContent = `${monthStr}`;
          opt.selected = true;
          monthSelect.appendChild(opt);
        }
      }

      populatePropertyDropdowns();
      handlePropertyChangeInEntry();
      updateLiveSplitPreview();
    }

    // Populate property dropdowns
    function populatePropertyDropdowns() {
      const entryPropSelect = document.getElementById('entry-property');
      const tenantPropSelect = document.getElementById('tenant-property-id');

      const optionsHtml = appData.properties.map(p => 
        `<option value="${p.id}">${p.name}</option>`
      ).join('');

      if (entryPropSelect) entryPropSelect.innerHTML = optionsHtml;
      if (tenantPropSelect) tenantPropSelect.innerHTML = optionsHtml;
    }

    // Handle property selection change in Entry Form
    function handlePropertyChangeInEntry() {
      const propId = document.getElementById('entry-property').value;
      const prop = appData.properties.find(p => p.id === propId);
      const tenant = appData.tenants.find(t => t.propertyId === propId && t.isActive !== false);
      const isIncome = document.getElementById('entry-type').value === 'income';

      const tenantBox = document.getElementById('entry-tenant-info-box');
      const tenantNameEl = document.getElementById('entry-tenant-name');
      const suggestedRentEl = document.getElementById('entry-suggested-rent');
      const amountInput = document.getElementById('entry-amount');

      if (isIncome && tenant) {
        tenantBox.classList.remove('hidden');
        tenantNameEl.textContent = tenant.name + ` (${tenant.mobile})`;
        suggestedRentEl.textContent = fmt(tenant.rent);
        // ALWAYS default to the tenant rent automatically (v5.0)
        amountInput.value = tenant.rent;
      } else if (isIncome && !tenant) {
        tenantBox.classList.remove('hidden');
        tenantNameEl.textContent = 'No active tenant (Vacant)';
        suggestedRentEl.textContent = 'Rent not set';
        amountInput.value = '';
      } else {
        tenantBox.classList.add('hidden');
      }

      updateLiveSplitPreview();
    }

    // Update Live Partnership Split preview in Entry Form (ONLY for Partnership Properties)
    function updateLiveSplitPreview() {
      const propId = document.getElementById('entry-property').value;
      const amount = parseFloat(document.getElementById('entry-amount').value) || 0;
      const prop = appData.properties.find(p => p.id === propId) || appData.properties[0];
      const splitContainer = document.getElementById('entry-split-container');

      if (!prop || !prop.isPartnership) {
        // HIDE COMPLETELY for self-owned / non-partnership properties
        if (splitContainer) splitContainer.classList.add('hidden');
        return;
      }

      // SHOW ONLY for Partnership properties
      if (splitContainer) splitContainer.classList.remove('hidden');

      const p1Share = Math.round((amount * (prop.p1Share || 50)) / 100);
      const p2Share = amount - p1Share;

      document.getElementById('entry-split-ratio-tag').textContent = `${prop.p1Share}% / ${prop.p2Share}%`;
      document.getElementById('entry-p1-label').textContent = `${prop.p1Name || 'P1'} (${prop.p1Share}%):`;
      document.getElementById('entry-p2-label').textContent = `${prop.p2Name || 'P2'} (${prop.p2Share}%):`;
      document.getElementById('entry-p1-amount').textContent = fmt(p1Share);
      document.getElementById('entry-p2-amount').textContent = fmt(p2Share);
    }


    // Helper: Ensure all partners from properties & default registry are synchronized (v10.0)
    function syncPartnersWithProperties() {
      if (!Array.isArray(appData.partners)) appData.partners = [];

      // Ensure primary default partners are always present
      if (!appData.partners.some(p => p.name === 'Vinubhai Dudhat')) {
        appData.partners.push({ id: 'part-vinubhai', name: 'Vinubhai Dudhat', mobile: '9979112763' });
      }
      if (!appData.partners.some(p => p.name === 'Jagdishbhai Dudhat')) {
        appData.partners.unshift({ id: 'part-jagdishbhai', name: 'Jagdishbhai Dudhat', mobile: '9723339384' });
      }

      // Automatically scan all properties and add any partner named in properties
      if (Array.isArray(appData.properties)) {
        appData.properties.forEach(pr => {
          if (pr.isPartnership) {
            if (pr.p1Name && !appData.partners.some(p => p.name === pr.p1Name)) {
              appData.partners.push({ id: 'part-' + Date.now(), name: pr.p1Name, mobile: pr.p1Name === 'Vinubhai Dudhat' ? '9979112763' : '' });
            }
            if (pr.p2Name && !appData.partners.some(p => p.name === pr.p2Name)) {
              appData.partners.push({ id: 'part-' + Date.now() + '2', name: pr.p2Name, mobile: pr.p2Name === 'Vinubhai Dudhat' ? '9979112763' : '' });
            }
          }
        });
      }
    }

    // Helper: Compute unified Owner & Partner net profit (100% Self-Owned + Partnership Share - v7.0)
    function computeDynamicPartnerProfits(filterFn) {
      const totals = {};
      const ownerName = (appData.owner && appData.owner.name) || 'Jagdishbhai Dudhat';
      totals[ownerName] = 0;

      // Ensure all registered partners are present in map
      if (Array.isArray(appData.partners)) {
        appData.partners.forEach(p => {
          if (totals[p.name] === undefined) totals[p.name] = 0;
        });
      }

      appData.transactions.forEach(t => {
        if (filterFn && !filterFn(t)) return;

        const prop = appData.properties.find(p => p.id === t.propertyId);
        if (!prop) return;

        // Case 1: 100% Self-Owned Property OR Partnership where both p1 and p2 are the same Owner
        if (!prop.isPartnership || (prop.p1Name === prop.p2Name)) {
          const targetOwner = (!prop.isPartnership ? ownerName : (prop.p1Name || ownerName));
          if (totals[targetOwner] === undefined) totals[targetOwner] = 0;
          if (t.type === 'income') {
            totals[targetOwner] += (t.amount || 0);
          } else {
            totals[targetOwner] -= (t.amount || 0);
          }
        } else {
          // Case 2: Partnership Property (e.g. 50% Owner + 50% Partner)
          const p1 = prop.p1Name || ownerName;
          const p2 = prop.p2Name || 'Partner 2';
          if (totals[p1] === undefined) totals[p1] = 0;
          if (totals[p2] === undefined) totals[p2] = 0;

          // Calculate share dynamically if needed or use recorded p1Share/p2Share
          const s1 = (t.p1Share !== undefined && t.p2Share !== undefined && (t.p1Share + t.p2Share === t.amount))
            ? t.p1Share
            : Math.round((t.amount * (prop.p1Share || 50)) / 100);
          const s2 = (t.p1Share !== undefined && t.p2Share !== undefined && (t.p1Share + t.p2Share === t.amount))
            ? t.p2Share
            : (t.amount - s1);

          if (t.type === 'income') {
            totals[p1] += s1;
            totals[p2] += s2;
          } else {
            totals[p1] -= s1;
            totals[p2] -= s2;
          }
        }
      });

      return totals;
    }

    // Helper: Get detailed breakdown for a specific person (100% Self-Owned vs Partnership Share - v7.0)
    function getPersonDetailedBreakdown(personName, filterFn) {
      const ownerName = (appData.owner && appData.owner.name) || 'Jagdishbhai Dudhat';
      let selfNet = 0;
      let partNet = 0;

      appData.transactions.forEach(t => {
        if (filterFn && !filterFn(t)) return;
        const prop = appData.properties.find(p => p.id === t.propertyId);
        if (!prop) return;

        const sign = t.type === 'income' ? 1 : -1;

        if (!prop.isPartnership || (prop.p1Name === prop.p2Name)) {
          const targetOwner = (!prop.isPartnership ? ownerName : (prop.p1Name || ownerName));
          if (targetOwner === personName) {
            selfNet += sign * (t.amount || 0);
          }
        } else {
          const s1 = (t.p1Share !== undefined && t.p2Share !== undefined && (t.p1Share + t.p2Share === t.amount))
            ? t.p1Share
            : Math.round((t.amount * (prop.p1Share || 50)) / 100);
          const s2 = (t.p1Share !== undefined && t.p2Share !== undefined && (t.p1Share + t.p2Share === t.amount))
            ? t.p2Share
            : (t.amount - s1);

          if (prop.p1Name === personName) partNet += sign * s1;
          if (prop.p2Name === personName) partNet += sign * s2;
        }
      });

      return {
        selfNet,
        partNet,
        totalNet: selfNet + partNet
      };
    }

    // RENDER: Partners Directory & Owner Profile (100% Self + 50% Partnership Combined - v10.0)
    function renderPartners() {
      syncPartnersWithProperties();
      if (!appData.owner) {
        appData.owner = { name: 'Jagdishbhai Dudhat', mobile: '9723339384' };
      }

      const ownerName = appData.owner.name;
      const curMonth = getCurrentMonthStr();

      // Get full breakdown for Owner (100% Self-Owned + Partnership Share)
      const ownerBreakdown = getPersonDetailedBreakdown(ownerName);

      // Find Owner's 100% Self-Owned properties AND Partnership properties
      const selfProps = appData.properties.filter(p => !p.isPartnership || (p.p1Name === p.p2Name && p.p1Name === ownerName));
      const partProps = appData.properties.filter(p => p.isPartnership && p.p1Name !== p.p2Name && (p.p1Name === ownerName || p.p2Name === ownerName));

      // Render Owner Card with 100% + Partnership Share + Grand Total
      const ownerBox = document.getElementById('owner-profile-container');
      if (ownerBox) {
        ownerBox.innerHTML = `
          <div class="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-4 text-white shadow-lg border border-indigo-900/40 space-y-3">
            <div class="flex max-md:block items-start justify-between">
              <div class="flex items-center space-x-3">
                <div class="w-12 h-12 max-md:min-w-[32px] rounded-full bg-amber-400/20 border-2 border-amber-400 flex items-center justify-center text-2xl shadow-inner">
                  👑
                </div>
                <div>
                  <div class="flex items-center gap-1.5 max-md:block">
                    <h3 class="font-bold text-white text-base">${ownerName}</h3>
                    <span class="text-[10px] bg-amber-400/20 text-amber-300 font-semibold px-2 py-0.5 rounded-full border border-amber-400/30">Primary Owner (100% + Partnership)</span>
                  </div>
                  <p class="text-xs text-indigo-200 mt-0.5">📞 ${appData.owner.mobile || 'No mobile'}</p>
                </div>
              </div>
              <button onclick="openEditOwnerModal()" class="px-2.5 py-1.5 bg-white/10 hover:bg-white/20 text-indigo-200 text-xs font-semibold rounded-lg transition border border-white/10">
                ✏️ Edit
              </button>
            </div>

            <!-- Grand Total Combined Earnings (100% + Partnership) -->
            <div class="bg-gradient-to-r from-amber-500/20 to-emerald-500/20 rounded-xl p-3 border border-amber-400/30 flex items-center justify-between max-md:block">
              <div>
                <span class="text-[11px] text-amber-200 font-semibold block">Total Combined Earnings (100% Self + Partnership Share)</span>
                <span class="text-2xl font-extrabold text-amber-300">${fmt(ownerBreakdown.totalNet)}</span>
              </div>
              <span class="text-xs bg-emerald-500/30 text-emerald-200 px-2.5 py-1 rounded-lg border border-emerald-400/30 font-bold">
                Total Net Profit
              </span>
            </div>

            <!-- Split Breakdown: 100% Self-Owned vs Partnership Share -->
            <div class="grid grid-cols-2 gap-2 text-xs">
              <div class="bg-white/10 rounded-xl p-2.5 border border-white/10">
                <span class="text-[10px] text-indigo-200 block">👤 100% Self-Owned Profit:</span>
                <span class="font-bold text-white text-sm mt-0.5 block">${fmt(ownerBreakdown.selfNet)}</span>
              </div>
              <div class="bg-white/10 rounded-xl p-2.5 border border-white/10">
                <span class="text-[10px] text-indigo-200 block">🤝 Partnership (50%) Profit:</span>
                <span class="font-bold text-emerald-300 text-sm mt-0.5 block">${fmt(ownerBreakdown.partNet)}</span>
              </div>
            </div>

            <!-- Properties Chips -->
            <div class="text-xs space-y-1.5 pt-1 border-t border-white/10">
              <div>
                <span class="text-indigo-200 text-[10px] block mb-1">Self-Owned 100% (${selfProps.length}) & Partnership (${partProps.length}):</span>
                <div class="flex flex-wrap gap-1.5">
                  ${selfProps.map(pr => `<span class="bg-amber-500/20 px-2 py-0.5 rounded text-[10px] font-semibold text-amber-200 border border-amber-400/30">👑 ${pr.name} (100%)</span>`).join('')}
                  ${partProps.map(pr => {
                    const sharePct = pr.p1Name === ownerName ? pr.p1Share : pr.p2Share;
                    return `<span class="bg-indigo-500/30 px-2 py-0.5 rounded text-[10px] font-semibold text-indigo-100 border border-indigo-400/30">🤝 ${pr.name} (${sharePct}%)</span>`;
                  }).join('')}
                </div>
              </div>
            </div>
          </div>
        `;
      }

      const list = document.getElementById('partners-card-list');
      if (!list) return;
      if (!Array.isArray(appData.partners)) appData.partners = [];

      if (appData.partners.length === 0) {
        list.innerHTML = `
          <div class="bg-white p-8 rounded-2xl text-center text-xs text-slate-400 border border-slate-200/80 space-y-2">
            <p>No partners added yet.</p>
            <button onclick="openAddPartner()" class="bg-indigo-600 text-white px-3 py-1.5 rounded-xl font-bold text-xs">+ Add First Partner</button>
          </div>
        `;
        return;
      }

      const monthProfits = computeDynamicPartnerProfits(t => t.month === curMonth);
      const allTimeProfits = computeDynamicPartnerProfits();

      // Separate other partners from owner
      const otherPartners = appData.partners.filter(p => p.name !== ownerName);

      if (otherPartners.length === 0) {
        list.innerHTML = `
          <div class="bg-white p-6 rounded-2xl text-center text-xs text-slate-400 border border-slate-200/80 space-y-2">
            <p>No other partners added yet.</p>
            <button type="button" onclick="openAddPartner()" class="bg-indigo-600 text-white px-3 py-1.5 rounded-xl font-bold text-xs shadow-sm">+ Add Partner</button>
          </div>
        `;
        return;
      }

      list.innerHTML = otherPartners.map(p => {
        // Find properties linked to this partner
        const linkedProps = appData.properties.filter(prop => 
          prop.isPartnership && (prop.p1Name === p.name || prop.p2Name === p.name)
        );

        const pBreakdown = getPersonDetailedBreakdown(p.name);
        const totalNet = pBreakdown.totalNet;
        const mNet = monthProfits[p.name] || 0;

        return `
          <div class="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/80 space-y-3">
            <div class="flex items-start justify-between">
              <div class="flex items-center space-x-3">
                <div class="w-12 h-12 rounded-full bg-indigo-50 border-2 border-indigo-500 flex items-center justify-center text-xl text-indigo-700 font-bold shadow-sm">
                  🤝
                </div>
                <div>
                  <h3 class="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                    ${p.name}
                  </h3>
                  <p class="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    <span>📞</span> ${p.mobile || 'No mobile'}
                  </p>
                </div>
              </div>
              <span class="text-xs font-bold ${p.name === ownerName ? 'text-amber-800 bg-amber-50 border-amber-200' : 'text-indigo-700 bg-indigo-50 border-indigo-200'} px-2.5 py-1 rounded-full border">
                ${p.name === ownerName ? '👑 Owner & Partner' : '🤝 Partner'}
              </span>
            </div>

            <!-- Prominent Total Earnings Card (v7.0 with 100% + 50% Breakdown) -->
            <div class="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl p-3 text-white shadow-sm space-y-2">
              <div class="flex items-center justify-between">
                <div>
                  <span class="text-[11px] text-emerald-100 font-medium block">Total Earnings</span>
                  <span class="text-xl font-extrabold tracking-tight">${fmt(totalNet)}</span>
                </div>
                <div class="text-right bg-white/20 px-2.5 py-1 rounded-lg backdrop-blur text-[11px]">
                  <span class="text-emerald-100 block text-[10px]">100% Self + Partnership</span>
                  <span class="font-bold">${fmt(pBreakdown.selfNet)} + ${fmt(pBreakdown.partNet)}</span>
                </div>
              </div>
            </div>

            <!-- Linked Properties Strip -->
            <div class="bg-slate-50 p-2 rounded-xl border border-slate-100 text-xs">
              <span class="text-slate-400 text-[10px] block mb-1">Partnership Properties (${linkedProps.length}):</span>
              ${linkedProps.length > 0 ? `
                <div class="flex flex-wrap gap-1.5">
                  ${linkedProps.map(pr => `<span class="bg-white border border-slate-200 px-2 py-0.5 rounded text-[11px] font-semibold text-slate-700">🏢 ${pr.name}</span>`).join('')}
                </div>
              ` : `<span class="text-slate-400 italic">Not linked to any property</span>`}
            </div>

            <!-- Actions -->
            <div class="grid grid-cols-4 gap-2 pt-2 border-t border-slate-100 text-xs max-md:grid-cols-2">
              ${p.mobile ? `
                <a href="tel:${p.mobile}" class="py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-semibold rounded-lg text-center transition">
                  📞 Call
                </a>
                <a href="https://wa.me/91${p.mobile}?text=${encodeURIComponent('Hello ' + p.name + ', your current month partnership profit share is ' + fmt(mNet) + '. Please review.')}" target="_blank" class="py-1.5 bg-green-50 text-green-700 hover:bg-green-100 font-semibold rounded-lg text-center transition">
                  💬 WhatsApp
                </a>
              ` : `
                <button disabled class="py-1.5 bg-slate-100 text-slate-400 font-semibold rounded-lg text-center">📞 Call</button>
                <button disabled class="py-1.5 bg-slate-100 text-slate-400 font-semibold rounded-lg text-center">💬 WhatsApp</button>
              `}
              <button onclick="editPartnerModal('${p.id}')" class="py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-semibold rounded-lg text-center transition">
                ✏️ Edit
              </button>
              <button onclick="deletePartner('${p.id}')" class="py-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 font-semibold rounded-lg text-center transition">
                🗑️ Delete
              </button>
            </div>
          </div>
        `;
      }).join('');
    }


    // Open Edit Owner Modal (v5.0)
    window.openEditOwnerModal = function() {
      if (!appData.owner) appData.owner = { name: 'Jagdishbhai Dudhat', mobile: '9825123456' };
      document.getElementById('owner-name-input').value = appData.owner.name;
      document.getElementById('owner-mobile-input').value = appData.owner.mobile || '';
      document.getElementById('modal-owner').classList.remove('hidden');
    };
    // Open Add Partner Modal (v16.0)
    window.openAddPartner = function() {
      const modal = document.getElementById('modal-partner');
      if (modal) {
        document.getElementById('modal-partner-title').textContent = 'Add New Partner';
        document.getElementById('partner-edit-id').value = '';
        document.getElementById('partner-name').value = '';
        document.getElementById('partner-mobile').value = '';
        modal.classList.remove('hidden');
      }
    };

    window.closePartnerModal = function() {
      const modal = document.getElementById('modal-partner');
      if (modal) modal.classList.add('hidden');
    };

    // Robust Form Submit Handler for Partner Modal
    function handlePartnerFormSubmit(e) {
    window.handlePartnerFormSubmit = handlePartnerFormSubmit;
      if (e) e.preventDefault();
      const editId = document.getElementById('partner-edit-id').value;
      const name = document.getElementById('partner-name').value.trim();
      const mobile = document.getElementById('partner-mobile').value.trim();

      if (!name) {
        showToast('Please enter partner name!', 'error');
        return;
      }
      if (!Array.isArray(appData.partners)) appData.partners = [];

      if (editId) {
        const idx = appData.partners.findIndex(p => p.id === editId);
        if (idx !== -1) {
          const oldName = appData.partners[idx].name;
          appData.partners[idx] = { ...appData.partners[idx], name, mobile };
          appData.properties.forEach(pr => {
            if (pr.p1Name === oldName) pr.p1Name = name;
            if (pr.p2Name === oldName) pr.p2Name = name;
          });
        }
        showToast('Partner details updated!', 'success');
      } else {
        const newPart = {
          id: 'part-' + Date.now(),
          name,
          mobile
        };
        appData.partners.push(newPart);
        showToast('New partner added successfully!', 'success');
      }

      saveData();
      populatePartnerDropdowns();
      renderPartners();
      renderDashboard();
      renderReports();
      closePartnerModal();
    };

    // Edit Partner Modal (Only Name & Mobile)
    window.editPartnerModal = function(partnerId) {
      const p = appData.partners.find(x => x.id === partnerId);
      if (!p) return;
      document.getElementById('modal-partner-title').textContent = 'Edit Partner';
      document.getElementById('partner-edit-id').value = p.id;
      document.getElementById('partner-name').value = p.name;
      document.getElementById('partner-mobile').value = p.mobile || '';
      document.getElementById('modal-partner').classList.remove('hidden');
    };

    // Delete Partner
    window.deletePartner = function(partnerId) {
      const p = appData.partners.find(x => x.id === partnerId);
      if (!p) return;
      appData.partners = appData.partners.filter(x => x.id !== partnerId);
      saveData();
      renderPartners();
      renderDashboard();
      renderReports();
      showToast('Partner deleted successfully!', 'success');
    };
    // RENDER: Dashboard (All-Time Total & Partner-Wise Total Breakdown - v6.0)
    function renderDashboard() {
      const dashDisplay = document.getElementById('dash-current-month-display');
      if (!dashDisplay) return;
      dashDisplay.textContent = `All-Time Summary (${appData.transactions.length} Entries)`;

      // Calculate ALL-TIME totals across all transactions
      let income = 0;
      let expense = 0;

      appData.transactions.forEach(t => {
        if (t.type === 'income') {
          income += t.amount;
        } else {
          expense += t.amount;
        }
      });

      const net = income - expense;

      document.getElementById('kpi-total-income').textContent = fmt(income);
      document.getElementById('kpi-total-expense').textContent = fmt(expense);
      document.getElementById('kpi-net-profit').textContent = fmt(net);

      // Occupancy badge
      const totalProps = appData.properties.length;
      const occupiedProps = new Set(appData.tenants.filter(t => t.isActive !== false).map(t => t.propertyId)).size;
      document.getElementById('dash-occupancy-badge').textContent = `${occupiedProps}/${totalProps} Rented`;

      // Compute ALL-TIME Owner Breakdown (100% Self-Owned + Partnership Share - v7.0)
      const ownerName = (appData.owner && appData.owner.name) || 'Jagdishbhai Dudhat';
      const ownerBreak = getPersonDetailedBreakdown(ownerName);
      const dashOwnerTitle = document.getElementById('dash-owner-title');
      const dashOwnerProfit = document.getElementById('dash-owner-self-profit');
      if (dashOwnerTitle) dashOwnerTitle.textContent = `${ownerName} (100% Self: ${fmt(ownerBreak.selfNet)} + 50% Share: ${fmt(ownerBreak.partNet)}):`;
      if (dashOwnerProfit) dashOwnerProfit.textContent = fmt(ownerBreak.totalNet);

      // Dynamic ALL-TIME Partner-Wise Total breakdown (v6.0 - All Transactions)
      const dynamicProfits = computeDynamicPartnerProfits();
      const partnersDiv = document.getElementById('dash-partners-split-list');
      const partnerEntries = Object.entries(dynamicProfits);

      if (partnerEntries.length === 0) {
        partnersDiv.innerHTML = `<div class="col-span-2 text-center text-indigo-200 text-xs py-1">No active partnership properties</div>`;
      } else {
        partnersDiv.innerHTML = partnerEntries.map(([name, amount]) => `
          <div class="bg-white/15 rounded-xl p-2.5 border border-white/15">
            <span class="text-indigo-200 text-[11px] block truncate">${name} (Total Share):</span>
            <span class="font-extrabold text-white text-sm sm:text-base mt-0.5 block">${fmt(amount)}</span>
          </div>
        `).join('');
      }

      // Recent Entries on Home Page (Newest added at top, rest below - NOT sorted by date)
      const recentList = document.getElementById('dash-recent-list');
      if (!recentList) return;
      const sortedTxs = appData.transactions.slice(0, 10);

      if (sortedTxs.length === 0) {
        recentList.innerHTML = `<p class="text-xs text-slate-400 py-4 text-center">No entries recorded yet</p>`;
        return;
      }

      recentList.innerHTML = sortedTxs.map(t => {
        const prop = appData.properties.find(p => p.id === t.propertyId);
        const propName = prop ? prop.name : 'Property';
        const isInc = t.type === 'income';
        return `
          <div class="py-2.5 flex max-md:block items-center justify-between text-xs">
            <div class="flex items-center space-x-2.5">
              <div class="w-8 h-8 max-md:min-w-[32px] rounded-full ${isInc ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'} flex items-center justify-center font-bold text-sm">
                ${isInc ? '₹' : '🧾'}
              </div>
              <div>
                <p class="font-bold text-slate-800">${isInc ? 'Rent Received' : (t.category || 'Expense')} <span class="text-[11px] max-md:block font-normal text-slate-500">(${propName})</span></p>
                <p class="text-[11px] text-slate-400">${t.date} • ${t.paymentMode}</p>
              </div>
            </div>
            <div class="text-right max-md:justify-between max-md:ml-[40px] max-md:text-left flex items-center space-x-2">
              <div>
                <p class="font-bold text-sm ${isInc ? 'text-emerald-600' : 'text-rose-600'}">
                  ${isInc ? '+' : '-'}${fmt(t.amount)}
                </p>
                <p class="text-[10px] text-slate-400">P1: ${fmt(t.p1Share)} | P2: ${fmt(t.p2Share)}</p>
              </div>
              ${isInc ? `<button onclick="openReceiptModal('${t.id}')" title="View Receipt" class="p-1.5 max-md:!ml-auto bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-lg text-xs font-bold transition">🧾</button>` : ''}
              <button onclick="deleteTransaction('${t.id}')" title="Delete" class="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg text-xs font-bold transition">🗑️</button>
            </div>
          </div>
        `;
      }).join('');
    }



    // RENDER: All Entries Page (entries.html - Newest added on top)
    function renderAllEntries() {
      const list = document.getElementById('all-entries-list');
      if (!list) return;

      const propFilter = document.getElementById('all-entries-prop-filter');
      if (propFilter && propFilter.options.length <= 1) {
        propFilter.innerHTML = '<option value="ALL">All Properties</option>' +
          appData.properties.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
      }

      const searchQ = (document.getElementById('all-entries-search')?.value || '').toLowerCase().trim();
      const selectedProp = (propFilter && propFilter.value) ? propFilter.value : 'ALL';
      const typeFilterEl = document.getElementById('all-entries-type-filter');
      const selectedType = (typeFilterEl && typeFilterEl.value) ? typeFilterEl.value : 'ALL';

      // Keep exact array order: newest added is at index 0 (top), older below
      const filtered = appData.transactions.filter(t => {
        if (selectedProp !== 'ALL' && t.propertyId !== selectedProp) return false;
        if (selectedType !== 'ALL' && t.type !== selectedType) return false;
        if (searchQ) {
          const prop = appData.properties.find(p => p.id === t.propertyId);
          const propName = prop ? prop.name.toLowerCase() : '';
          const cat = (t.category || '').toLowerCase();
          const rem = (t.remarks || '').toLowerCase();
          const amt = String(t.amount || '');
          if (!propName.includes(searchQ) && !cat.includes(searchQ) && !rem.includes(searchQ) && !t.date.includes(searchQ) && !amt.includes(searchQ)) {
            return false;
          }
        }
        return true;
      });

      let totInc = 0;
      let totExp = 0;
      filtered.forEach(t => {
        if (t.type === 'income') totInc += (t.amount || 0);
        else totExp += (t.amount || 0);
      });

      const countEl = document.getElementById('all-entries-count');
      const incEl = document.getElementById('all-entries-income');
      const expEl = document.getElementById('all-entries-expense');
      if (countEl) countEl.textContent = filtered.length;
      if (incEl) incEl.textContent = fmt(totInc);
      if (expEl) expEl.textContent = fmt(totExp);

      if (filtered.length === 0) {
        list.innerHTML = `<p class="text-xs text-slate-400 py-6 text-center">No matching entries found.</p>`;
        return;
      }

      list.innerHTML = filtered.map(t => {
        const prop = appData.properties.find(p => p.id === t.propertyId);
        const propName = prop ? prop.name : 'Property';
        const isInc = t.type === 'income';
        return `
          <div class="py-2.5 flex max-md:block items-center justify-between text-xs">
            <div class="flex items-center space-x-2.5">
              <div class="w-8 h-8 max-md:min-w-[32px] rounded-full ${isInc ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'} flex items-center justify-center font-bold text-sm">
                ${isInc ? '₹' : '🧾'}
              </div>
              <div>
                <p class="font-bold text-slate-800">${isInc ? 'Rent Received' : (t.category || 'Expense')} <span class="text-[11px] max-md:block font-normal text-slate-500">(${propName})</span></p>
                <p class="text-[11px] text-slate-400">${t.date} • ${t.month} • ${t.paymentMode}${t.remarks ? ' • ' + t.remarks : ''}</p>
              </div>
            </div>
            <div class="text-right max-md:justify-between max-md:ml-[40px] max-md:text-left flex items-center space-x-2">
              <div>
                <p class="font-bold text-sm ${isInc ? 'text-emerald-600' : 'text-rose-600'}">
                  ${isInc ? '+' : '-'}${fmt(t.amount)}
                </p>
                <p class="text-[10px] text-slate-400">P1: ${fmt(t.p1Share)} | P2: ${fmt(t.p2Share)}</p>
              </div>
              ${isInc ? `<button onclick="openReceiptModal('${t.id}')" title="View Receipt" class="p-1.5 max-md:!ml-auto bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-lg text-xs font-bold transition">🧾</button>` : ''}
              <button onclick="deleteTransaction('${t.id}')" title="Delete" class="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg text-xs font-bold transition">🗑️</button>
            </div>
          </div>
        `;
      }).join('');
    }

    // Populate Partner Dropdowns across the App (Property Modal & Report Filter)
    function populatePartnerDropdowns() {
      syncPartnersWithProperties();
      const p1Select = document.getElementById('prop-p1-select');
      const p2Select = document.getElementById('prop-p2-select');
      const repPartnerSelect = document.getElementById('report-partner-select');

      let partnerOpts = appData.partners.map(p => `<option value="${p.name}">${p.name}</option>`).join('');
      if (!partnerOpts) {
        partnerOpts = `<option value="Jagdishbhai Dudhat">Jagdishbhai Dudhat</option><option value="Vinubhai Dudhat">Vinubhai Dudhat</option>`;
      }

      if (p1Select) p1Select.innerHTML = partnerOpts;
      if (p2Select) p2Select.innerHTML = partnerOpts;

      // Populate Report Filter Dropdown with Owner (Once) + Other Partners (v16.0)
      if (repPartnerSelect) {
        const currentVal = repPartnerSelect.value || 'ALL';
        const ownerName = (appData.owner && appData.owner.name) || 'Jagdishbhai Dudhat';
        // Filter out owner so owner name NEVER shows twice!
        const otherPartners = appData.partners.filter(p => p.name !== ownerName);

        let repOpts = `<option value="ALL">All Partners & Owner</option>` +
          `<option value="OWNER_TOTAL">👑 ${ownerName} (Owner - Combined)</option>` +
          otherPartners.map(p => `<option value="${p.name}">🤝 ${p.name} (Partner)</option>`).join('');
        repPartnerSelect.innerHTML = repOpts;
        if (currentVal === 'OWNER_SELF') repPartnerSelect.value = 'OWNER_TOTAL';
        else repPartnerSelect.value = currentVal;
      }
    }
    // RENDER: Properties List
    function renderProperties() {
      const list = document.getElementById('properties-card-list');
      if (!list) return;
      list.innerHTML = appData.properties.map(p => {
        const tenant = appData.tenants.find(t => t.propertyId === p.id && t.isActive !== false);
        return `
          <div class="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/80 space-y-3">
            <div class="flex items-start justify-between max-md:block">
              <div>
                <div class="flex items-center gap-2 max-md:block">
                  <h3 class="font-bold text-slate-800 text-sm">${p.name}</h3>
                  
                </div>
                <p class="text-xs text-slate-500 mt-1">${p.address}</p>
              </div>
              <span class="text-xs px-2.5 py-1 rounded-full font-bold ${
                tenant ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
              }">
                ${tenant ? 'Rented' : 'Vacant'}
              </span>
            </div>

            <!-- Tenant Quick Strip -->
            ${tenant ? `
              <div class="bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
                <div class="flex items-center space-x-2">
                  <div class="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                    👤
                  </div>
                  <div>
                    <span class="text-slate-400 text-[10px] block">Current Tenant</span>
                    <span class="font-bold text-slate-800">${tenant.name}</span>
                  </div>
                </div>
                <div class="text-right">
                  <span class="text-slate-400 text-[10px] block">Monthly Rent</span>
                  <span class="font-bold text-emerald-700">${fmt(tenant.rent)}</span>
                </div>
              </div>
            ` : `
              <div class="bg-amber-50 p-2 rounded-xl text-xs text-amber-800 flex justify-between items-center">
                <span>Currently vacant (no tenant).</span>
                <button onclick="openAddTenantForProperty('${p.id}')" class="text-indigo-600 font-bold hover:underline text-xs">+ Assign Tenant</button>
              </div>
            `}

            <!-- Partnership ratio & actions (v5.0 with Owner Name) -->
            <div class="flex items-center justify-between max-md:block text-xs pt-2 border-t border-slate-100">
              <span class="text-slate-500 max-md:mb-[10px] max-md:block ">${p.isPartnership ? `Partnership: <strong class="text-indigo-700">${p.p1Name} (${p.p1Share}%) / ${p.p2Name} (${p.p2Share}%)</strong>` : `<strong class="text-emerald-700">👑 Owner: ${(appData.owner && appData.owner.name) || 'Primary Owner'} (100% Self-Owned)</strong>`}</span>
              <div class="flex items-center gap-2">
                <button onclick="editProperty('${p.id}')" class="px-2.5 py-1 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg font-semibold text-xs transition">
                  ✏️ Edit
                </button>
                <button onclick="deleteProperty('${p.id}')" class="px-2.5 py-1 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg font-semibold text-xs transition">
                  🗑️ Delete
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    // Deactivate Tenant (Vacates assigned property & moves tenant to deactivated list)
    window.deactivateTenant = function(tenId) {
      const idx = appData.tenants.findIndex(t => t.id === tenId);
      if (idx === -1) return;
      appData.tenants[idx].isActive = false;
      appData.tenants[idx].deactivatedDate = new Date().toISOString().slice(0, 10);
      saveData();
      renderTenants(document.getElementById('tenant-search-input')?.value || '');
      if (document.getElementById('properties-card-list')) renderProperties();
      if (document.getElementById('dash-recent-list')) renderDashboard();
      showToast('Tenant deactivated! Assigned property is now Vacant.', 'success');
    };

    // Reactivate Tenant
    window.reactivateTenant = function(tenId) {
      const idx = appData.tenants.findIndex(t => t.id === tenId);
      if (idx === -1) return;
      appData.tenants[idx].isActive = true;
      delete appData.tenants[idx].deactivatedDate;
      saveData();
      renderTenants(document.getElementById('tenant-search-input')?.value || '');
      if (document.getElementById('properties-card-list')) renderProperties();
      if (document.getElementById('dash-recent-list')) renderDashboard();
      showToast('Tenant reactivated and assigned to property!', 'success');
    };

    // RENDER: Tenants Directory (Active List + Separate Deactivated List)
    function renderTenants(filterQuery = '') {
      const list = document.getElementById('tenants-card-list');
      if (!list) return;
      const q = filterQuery.toLowerCase().trim();

      const matchesQuery = (t) => {
        if (!q) return true;
        const p = appData.properties.find(prop => prop.id === t.propertyId);
        return t.name.toLowerCase().includes(q) ||
               t.mobile.includes(q) ||
               (p && p.name.toLowerCase().includes(q));
      };

      const activeTenants = appData.tenants.filter(t => t.isActive !== false && matchesQuery(t));
      const deactivatedTenants = appData.tenants.filter(t => t.isActive === false && matchesQuery(t));

      if (activeTenants.length === 0) {
        list.innerHTML = `<div class="bg-white p-6 rounded-2xl text-center text-xs text-slate-400">No active tenants found.</div>`;
      } else {
        list.innerHTML = activeTenants.map(t => {
          const prop = appData.properties.find(p => p.id === t.propertyId);
          const propName = prop ? prop.name : 'Other Property';
          return `
            <div class="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/80 space-y-3">
              <div class="flex items-start justify-between max-md:block">
                <div class="flex items-center space-x-3 max-md:mb-[12px]">
                  <div class="w-14 h-14 rounded-full bg-indigo-100 border-2 border-indigo-500 overflow-hidden flex items-center justify-center font-bold text-indigo-700 text-xl shadow-sm">
                    ${t.photo ? `<img src="${t.photo}" class="w-full h-full object-cover">` : '👤'}
                  </div>
                  <div>
                    <h3 class="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                      ${t.name}
                    </h3>
                    <p class="text-xs text-indigo-600 font-semibold flex items-center gap-1 mt-0.5">
                      <span>🏢</span> ${propName}
                    </p>
                    <p class="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <span>📞</span> ${t.mobile}
                    </p>
                  </div>
                </div>
                <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  ${fmt(t.rent)}/mo
                </span>
              </div>

              <!-- Address Strip -->
              <div class="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs">
                <span class="text-slate-400 text-[10px] block">Permanent Address:</span>
                <p class="text-slate-700 font-medium leading-relaxed">${t.address}</p>
              </div>

              <!-- Action buttons -->
              <div class="grid grid-cols-6 gap-1.5 pt-2 border-t border-slate-100 text-[11px] max-md:grid-cols-3">
                <button onclick="viewTenantModal('${t.id}')" class="py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-semibold rounded-lg text-center transition">
                  Card
                </button>
                <a href="tel:${t.mobile}" class="py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-semibold rounded-lg text-center transition">
                  📞 Call
                </a>
                <a href="https://wa.me/91${t.mobile}?text=${encodeURIComponent('Hello ' + t.name + ', reminder to pay your monthly rent of ' + fmt(t.rent) + ' for ' + propName + '. Thank you!')}" target="_blank" class="py-1.5 bg-amber-50 text-amber-800 hover:bg-amber-100 font-semibold rounded-lg text-center transition">
                  🔔 Remind
                </a>
                <button onclick="editTenantModal('${t.id}')" class="py-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 font-semibold rounded-lg text-center transition">
                  Edit
                </button>
                <button onclick="deactivateTenant('${t.id}')" title="Deactivate & Vacate Property" class="py-1.5 bg-orange-50 text-orange-700 hover:bg-orange-100 font-semibold rounded-lg text-center transition">
                  ⏸️ Deactivate
                </button>
                <button onclick="deleteTenant('${t.id}')" class="py-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 font-semibold rounded-lg text-center transition">
                  🗑️
                </button>
              </div>
            </div>
          `;
        }).join('');
      }

      // Render Deactivated Tenants List separately
      const deactSection = document.getElementById('deactivated-tenants-section');
      const deactList = document.getElementById('deactivated-tenants-list');
      const deactCount = document.getElementById('deactivated-tenants-count');
      if (deactSection && deactList) {
        if (deactivatedTenants.length === 0) {
          deactSection.classList.add('hidden');
        } else {
          deactSection.classList.remove('hidden');
          if (deactCount) deactCount.textContent = deactivatedTenants.length;
          deactList.innerHTML = deactivatedTenants.map(t => {
            const prop = appData.properties.find(p => p.id === t.propertyId);
            const propName = prop ? prop.name : 'Other Property';
            return `
              <div class="bg-slate-50/90 rounded-2xl p-4 shadow-sm border border-slate-200 space-y-2.5 opacity-90">
                <div class="flex items-start justify-between max-md:block">
                  <div class="flex items-center space-x-3">
                    <div class="w-12 h-12 rounded-full bg-slate-200 border-2 border-slate-400 overflow-hidden flex items-center justify-center font-bold text-slate-600 text-lg">
                      ${t.photo ? `<img src="${t.photo}" class="w-full h-full object-cover grayscale">` : '👤'}
                    </div>
                    <div>
                      <div class="flex items-center gap-2">
                        <h4 class="font-bold text-slate-700 text-sm">${t.name}</h4>
                        <span class="text-[10px] font-bold bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full">Deactivated</span>
                      </div>
                      <p class="text-xs text-slate-500 mt-0.5">🏢 Past Property: ${propName}</p>
                      <p class="text-xs text-slate-500 mt-0.5">📞 ${t.mobile}${t.deactivatedDate ? ' • Vacated: ' + t.deactivatedDate : ''}</p>
                    </div>
                  </div>
                </div>
                <div class="grid grid-cols-4 gap-1.5 pt-2 border-t border-slate-200 text-[11px]">
                  <button onclick="viewTenantModal('${t.id}')" class="py-1.5 bg-white text-indigo-700 border border-slate-200 hover:bg-indigo-50 font-semibold rounded-lg text-center transition">
                    Card
                  </button>
                  <button onclick="reactivateTenant('${t.id}')" class="py-1.5 bg-emerald-600 text-white hover:bg-emerald-700 font-semibold rounded-lg text-center transition">
                    ✅ Reactivate
                  </button>
                  <button onclick="editTenantModal('${t.id}')" class="py-1.5 bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 font-semibold rounded-lg text-center transition">
                    Edit
                  </button>
                  <button onclick="deleteTenant('${t.id}')" class="py-1.5 bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100 font-semibold rounded-lg text-center transition">
                    🗑️ Delete
                  </button>
                </div>
              </div>
            `;
          }).join('');
        }
      }
    }

    // View Tenant Profile Modal
    window.viewTenantModal = function(tenantId) {
      const t = appData.tenants.find(x => x.id === tenantId);
      if (!t) return;
      const prop = appData.properties.find(p => p.id === t.propertyId);

      document.getElementById('view-tenant-name').textContent = t.name;
      document.getElementById('view-tenant-property').textContent = prop ? prop.name : '-';
      document.getElementById('view-tenant-mobile').textContent = t.mobile;
      document.getElementById('view-tenant-rent').textContent = fmt(t.rent);
      document.getElementById('view-tenant-deposit').textContent = fmt(t.deposit);
      document.getElementById('view-tenant-start-date').textContent = t.startDate || '-';
      document.getElementById('view-tenant-id-proof').textContent = t.idProof || '-';
      document.getElementById('view-tenant-address').textContent = t.address;

      const avatar = document.getElementById('view-tenant-avatar');
      if (t.photo) {
        avatar.innerHTML = `<img src="${t.photo}" class="w-full h-full object-cover">`;
      } else {
        avatar.innerHTML = '👤';
      }

      document.getElementById('btn-view-call').href = `tel:${t.mobile}`;
      document.getElementById('btn-view-whatsapp').href = `https://wa.me/91${t.mobile}`;

      document.getElementById('modal-view-tenant').classList.remove('hidden');
    };

    // Delete Property with In-page Confirmation Modal
    window.deleteProperty = function(propId) {
      const prop = appData.properties.find(p => p.id === propId);
      if (!prop) return;

      const linkedTenant = appData.tenants.find(t => t.propertyId === propId);
      document.getElementById('delete-target-prop-id').value = propId;
      document.getElementById('confirm-delete-prop-desc').textContent = `Deleting "${prop.name}" will remove it from your property list.`;

      const warningEl = document.getElementById('confirm-delete-prop-warning');
      if (linkedTenant) {
        warningEl.textContent = `⚠️ Assigned tenant "${linkedTenant.name}" will also be removed.`;
        warningEl.classList.remove('hidden');
      } else {
        warningEl.classList.add('hidden');
      }

      document.getElementById('modal-confirm-delete-property').classList.remove('hidden');
    };

    function executePropertyDeletion(propId) {
      // Remove linked tenants
      appData.tenants = appData.tenants.filter(t => t.propertyId !== propId);
      // Remove property
      appData.properties = appData.properties.filter(p => p.id !== propId);

      saveData();
      populatePropertyDropdowns();
      renderProperties();
      renderTenants();
      renderDashboard();
      showToast('Property deleted successfully!', 'success');
    }

    // Edit Property
    window.editProperty = function(propId) {
      const p = appData.properties.find(x => x.id === propId);
      if (!p) return;
      document.getElementById('modal-property-title').textContent = 'Edit Property';
      document.getElementById('prop-edit-id').value = p.id;
      document.getElementById('prop-name').value = p.name;
      document.getElementById('prop-type').value = p.type;
      document.getElementById('prop-address').value = p.address;
      const isPart = p.isPartnership !== false;
      const partCheckbox = document.getElementById('prop-has-partnership');
      const partContainer = document.getElementById('prop-partnership-fields-container');
      const partBadge = document.getElementById('prop-partnership-status-badge');

      partCheckbox.checked = isPart;
      if (isPart) {
        partContainer.classList.remove('hidden');
        partBadge.textContent = 'Partnership';
        partBadge.className = 'text-[10px] font-semibold text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-md border border-indigo-200';
      } else {
        partContainer.classList.add('hidden');
        partBadge.textContent = 'Self-Owned (100%)';
        partBadge.className = 'text-[10px] font-semibold text-slate-500 bg-white/80 px-2 py-0.5 rounded-md border border-slate-200';
      }

      populatePartnerDropdowns();
      const p1Sel = document.getElementById('prop-p1-select');
      const p2Sel = document.getElementById('prop-p2-select');
      if (p1Sel) p1Sel.value = p.p1Name || (appData.partners[0] ? appData.partners[0].name : 'Jagdishbhai Dudhat');
      if (p2Sel) p2Sel.value = p.p2Name || (appData.partners[1] ? appData.partners[1].name : 'Vinubhai Dudhat');
      document.getElementById('prop-p1-share').value = p.p1Share || 50;
      document.getElementById('prop-p2-share').value = p.p2Share || 50;

      const modalDelBtn = document.getElementById('btn-modal-delete-property');
      if (modalDelBtn) modalDelBtn.classList.remove('hidden');

      document.getElementById('modal-property').classList.remove('hidden');
    };

    // Open Add Tenant for Property
    window.openAddTenantForProperty = function(propId) {
      openAddTenant();
      const select = document.getElementById('tenant-property-id');
      if (select) select.value = propId;
    };

    // Open Add Tenant Modal
    function openAddTenant() {
      document.getElementById('modal-tenant-title').textContent = 'Add New Tenant';
      document.getElementById('tenant-edit-id').value = '';
      document.getElementById('form-tenant').reset();
      document.getElementById('tenant-photo-data').value = '';
      document.getElementById('tenant-photo-preview').innerHTML = '👤';
      document.getElementById('tenant-start-date').value = new Date().toISOString().slice(0, 10);
      populatePropertyDropdowns();
      document.getElementById('modal-tenant').classList.remove('hidden');
    }

    // Edit Tenant Modal
    window.editTenantModal = function(tenantId) {
      const t = appData.tenants.find(x => x.id === tenantId);
      if (!t) return;
      document.getElementById('modal-tenant-title').textContent = 'Edit Tenant';
      document.getElementById('tenant-edit-id').value = t.id;
      document.getElementById('tenant-name').value = t.name;
      document.getElementById('tenant-mobile').value = t.mobile;
      document.getElementById('tenant-address').value = t.address;
      document.getElementById('tenant-rent').value = t.rent;
      document.getElementById('tenant-deposit').value = t.deposit;
      document.getElementById('tenant-start-date').value = t.startDate || '';
      document.getElementById('tenant-id-proof').value = t.idProof || '';
      document.getElementById('tenant-photo-data').value = t.photo || '';

      const preview = document.getElementById('tenant-photo-preview');
      if (t.photo) {
        preview.innerHTML = `<img src="${t.photo}" class="w-full h-full object-cover">`;
      } else {
        preview.innerHTML = '👤';
      }

      populatePropertyDropdowns();
      document.getElementById('tenant-property-id').value = t.propertyId;
      document.getElementById('modal-tenant').classList.remove('hidden');
    };

    // RENDER: Reports & Annual Summary Chart with Partner Filter (v4.0)
    function renderReports() {
      if (!document.getElementById('annual-summary-chart')) return;
      populatePartnerDropdowns();
      const selectedYear = document.getElementById('report-year-select').value;
      const partnerSelect = document.getElementById('report-partner-select');
      const selectedPartner = partnerSelect ? partnerSelect.value : 'ALL';

      const months = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
      const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

      let incomeData = new Array(12).fill(0);
      let expenseData = new Array(12).fill(0);
      let annualIncome = 0;
      let annualExpense = 0;

      appData.transactions.forEach(t => {
        if (t.month && t.month.startsWith(selectedYear)) {
          const mIdx = parseInt(t.month.split('-')[1], 10) - 1;
          if (mIdx >= 0 && mIdx < 12) {
            const prop = appData.properties.find(p => p.id === t.propertyId);
            let effectiveIncome = 0;
            let effectiveExpense = 0;

            const ownerName = (appData.owner && appData.owner.name) || 'Jagdishbhai Dudhat';
            if (selectedPartner === 'ALL') {
              // ALL COMBINED (Partnership + Self-Owned)
              if (t.type === 'income') effectiveIncome = t.amount;
              else effectiveExpense = t.amount;
            } else if (selectedPartner === 'OWNER_TOTAL' || selectedPartner === 'OWNER_SELF') {
              // OWNER FULL CALCULATION (100% Self-Owned + Partnership Share)
              if (prop) {
                if (!prop.isPartnership || prop.p1Name === prop.p2Name) {
                  if (t.type === 'income') effectiveIncome = t.amount;
                  else effectiveExpense = t.amount;
                } else {
                  const s1 = (t.p1Share !== undefined && t.p2Share !== undefined && (t.p1Share + t.p2Share === t.amount))
                    ? t.p1Share
                    : Math.round((t.amount * (prop.p1Share || 50)) / 100);
                  const s2 = (t.p1Share !== undefined && t.p2Share !== undefined && (t.p1Share + t.p2Share === t.amount))
                    ? t.p2Share
                    : (t.amount - s1);
                  if (prop.p1Name === ownerName) {
                    if (t.type === 'income') effectiveIncome += s1;
                    else effectiveExpense += s1;
                  }
                  if (prop.p2Name === ownerName) {
                    if (t.type === 'income') effectiveIncome += s2;
                    else effectiveExpense += s2;
                  }
                }
              }
            } else {
              // SPECIFIC PERSON FILTER (Includes their 100% Self-Owned + Partnership Share!)
              if (prop) {
                if (!prop.isPartnership || prop.p1Name === prop.p2Name) {
                  const targetOwner = !prop.isPartnership ? ownerName : (prop.p1Name || ownerName);
                  if (targetOwner === selectedPartner) {
                    if (t.type === 'income') effectiveIncome = t.amount;
                    else effectiveExpense = t.amount;
                  }
                } else {
                  const s1 = (t.p1Share !== undefined && t.p2Share !== undefined && (t.p1Share + t.p2Share === t.amount))
                    ? t.p1Share
                    : Math.round((t.amount * (prop.p1Share || 50)) / 100);
                  const s2 = (t.p1Share !== undefined && t.p2Share !== undefined && (t.p1Share + t.p2Share === t.amount))
                    ? t.p2Share
                    : (t.amount - s1);
                  if (prop.p1Name === selectedPartner) {
                    if (t.type === 'income') effectiveIncome += s1;
                    else effectiveExpense += s1;
                  }
                  if (prop.p2Name === selectedPartner) {
                    if (t.type === 'income') effectiveIncome += s2;
                    else effectiveExpense += s2;
                  }
                }
              }
            }

            incomeData[mIdx] += effectiveIncome;
            expenseData[mIdx] += effectiveExpense;
            annualIncome += effectiveIncome;
            annualExpense += effectiveExpense;
          }
        }
      });

      const annualNet = annualIncome - annualExpense;

      document.getElementById('rep-annual-income').textContent = fmt(annualIncome);
      document.getElementById('rep-annual-expense').textContent = fmt(annualExpense);
      document.getElementById('rep-annual-net').textContent = fmt(annualNet);

      // Annual Partner split breakdown section
      const repPartnersDiv = document.getElementById('rep-partners-annual-split');
      if (selectedPartner === 'ALL') {
        const annualPartnerProfits = computeDynamicPartnerProfits(t => t.month && t.month.startsWith(selectedYear));
        const annualPartnerEntries = Object.entries(annualPartnerProfits);

        if (annualPartnerEntries.length === 0) {
          repPartnersDiv.innerHTML = `<div class="col-span-2 text-center text-indigo-200 text-xs py-1">No partnership records for this year</div>`;
        } else {
          repPartnersDiv.innerHTML = annualPartnerEntries.map(([name, netShare]) => `
            <div class="bg-indigo-800/80 p-2.5 rounded-lg border border-indigo-700">
              <span class="text-indigo-200 block text-[11px] truncate">${name} Annual Share:</span>
              <span class="font-bold text-sm text-white">${fmt(netShare)}</span>
            </div>
          `).join('');
        }
      } else if (selectedPartner === 'OWNER_TOTAL' || selectedPartner === 'OWNER_SELF') {
        const ownerName = (appData.owner && appData.owner.name) || 'Jagdishbhai Dudhat';
        repPartnersDiv.innerHTML = `
          <div class="col-span-2 bg-gradient-to-r from-indigo-900 to-slate-900 p-3 rounded-xl border border-indigo-700 flex items-center justify-between">
            <div>
              <span class="text-amber-300 text-xs font-bold block flex items-center gap-1">👑 ${ownerName}</span>
              <span class="text-[11px] text-indigo-200">Owner Combined Profit (100% Self + Partnership Share) - ${selectedYear}</span>
            </div>
            <div class="text-right">
              <span class="text-base font-extrabold text-emerald-300">${fmt(annualNet)}</span>
            </div>
          </div>
        `;
      } else {
        repPartnersDiv.innerHTML = `
          <div class="col-span-2 bg-indigo-800/80 p-3 rounded-lg border border-indigo-700 flex items-center justify-between">
            <div>
              <span class="text-indigo-200 text-xs block">Partner: <strong class="text-white">${selectedPartner}</strong></span>
              <span class="text-[11px] text-indigo-300">Partnership Earnings in ${selectedYear}</span>
            </div>
            <div class="text-right">
              <span class="text-base font-extrabold text-emerald-300">${fmt(annualNet)}</span>
            </div>
          </div>
        `;
      }

      // Render Table
      const tableBody = document.getElementById('rep-monthly-table-body');
      tableBody.innerHTML = months.map((m, idx) => {
        const inc = incomeData[idx];
        const exp = expenseData[idx];
        const netMonth = inc - exp;
        return `
          <tr class="hover:bg-slate-50">
            <td class="py-2 px-2.5 font-bold text-slate-700">${monthLabels[idx]} (${m})</td>
            <td class="py-2 px-2.5 text-right text-emerald-600 font-semibold">${inc > 0 ? fmt(inc) : '-'}</td>
            <td class="py-2 px-2.5 text-right text-rose-600 font-semibold">${exp > 0 ? fmt(exp) : '-'}</td>
            <td class="py-2 px-2.5 text-right font-bold ${netMonth >= 0 ? 'text-indigo-700' : 'text-rose-700'}">
              ${netMonth !== 0 ? fmt(netMonth) : '-'}
            </td>
          </tr>
        `;
      }).join('');

      // Render Chart.js
      renderChart(monthLabels, incomeData, expenseData);
    }

    function renderChart(labels, income, expense) {
      const ctx = document.getElementById('annual-summary-chart');
      if (!ctx) return;

      if (chartInstance) {
        chartInstance.destroy();
      }

      chartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [
            {
              label: 'Rent Income',
              data: income,
              backgroundColor: '#10b981',
              borderRadius: 6,
              maxBarThickness: 16
            },
            {
              label: 'Expense',
              data: expense,
              backgroundColor: '#f43f5e',
              borderRadius: 6,
              maxBarThickness: 16
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'top',
              labels: {
                boxWidth: 12,
                font: { size: 10 }
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                callback: function(val) { return '₹' + val.toLocaleString('en-IN'); },
                font: { size: 9 }
              },
              grid: { color: '#f1f5f9' }
            },
            x: {
              ticks: { font: { size: 9 } },
              grid: { display: false }
            }
          }
        }
      });
    }

    // Print Full Report directly from JSON Data (v8.0)
    function printFullReport() {
      const ownerName = (appData.owner && appData.owner.name) || 'Jagdishbhai Dudhat';
      const ownerBreak = getPersonDetailedBreakdown(ownerName);
      
      let printWindow = window.open('', '_blank');
      if (!printWindow) {
        window.print();
        return;
      }

      let txRows = appData.transactions.map(t => {
        const prop = appData.properties.find(p => p.id === t.propertyId);
        const tenant = appData.tenants.find(x => x.id === t.tenantId);
        const isInc = t.type === 'income';
        return `
          <tr>
            <td style="padding:6px;border:1px solid #ddd;">${t.date}</td>
            <td style="padding:6px;border:1px solid #ddd;">${t.month}</td>
            <td style="padding:6px;border:1px solid #ddd;font-weight:bold;color:${isInc ? '#059669' : '#dc2626'};">${isInc ? 'Income (Rent)' : 'Expense (' + (t.category||'') + ')'}</td>
            <td style="padding:6px;border:1px solid #ddd;">${prop ? prop.name : '-'}</td>
            <td style="padding:6px;border:1px solid #ddd;">${tenant ? tenant.name : '-'}</td>
            <td style="padding:6px;border:1px solid #ddd;text-align:right;font-weight:bold;">${fmt(t.amount)}</td>
            <td style="padding:6px;border:1px solid #ddd;text-align:right;">${fmt(t.p1Share)}</td>
            <td style="padding:6px;border:1px solid #ddd;text-align:right;">${fmt(t.p2Share)}</td>
            <td style="padding:6px;border:1px solid #ddd;">${t.paymentMode||'-'}</td>
          </tr>
        `;
      }).join('');

      let htmlDoc = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Rent Manager - Complete Annual Summary Report</title>
          <style>
            body { font-family: 'Roboto', sans-serif; padding: 20px; color: #333; }
            h1, h2 { margin-bottom: 5px; }
            table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 12px; }
            th { background: #4338ca; color: white; padding: 8px; border: 1px solid #4338ca; text-align: left; }
            .kpi-box { display: flex; gap: 15px; margin: 15px 0; }
            .kpi { padding: 10px 15px; border-radius: 8px; background: #f3f4f6; border: 1px solid #e5e7eb; font-size: 13px; }
            @media print { button { display: none; } }
          </style>
        </head>
        <body>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <h1 style="color:#4338ca;">🏢 Rent Manager - Complete Financial Report</h1>
              <p style="margin:0;color:#666;">Owner: <strong>${ownerName}</strong> | Date: ${new Date().toLocaleDateString('en-IN')}</p>
            </div>
            <button onclick="window.print()" style="padding:10px 20px;background:#4338ca;color:white;border:none;border-radius:6px;cursor:pointer;font-weight:bold;">🖨️ Print / Save PDF</button>
          </div>

          <div class="kpi-box">
            <div class="kpi">Total Rent Income: <strong style="color:#059669;">${document.getElementById('kpi-total-income').textContent}</strong></div>
            <div class="kpi">Total Expense: <strong style="color:#dc2626;">${document.getElementById('kpi-total-expense').textContent}</strong></div>
            <div class="kpi">Net Profit: <strong style="color:#4338ca;">${document.getElementById('kpi-net-profit').textContent}</strong></div>
            <div class="kpi">Jagdishbhai Total Share: <strong>${fmt(ownerBreak.totalNet)}</strong></div>
          </div>

          <h2>📋 All Transactions:</h2>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Month</th>
                <th>Type / Category</th>
                <th>Property</th>
                <th>Tenant</th>
                <th style="text-align:right;">Amount</th>
                <th style="text-align:right;">Jagdishbhai</th>
                <th style="text-align:right;">Vinubhai</th>
                <th>Mode</th>
              </tr>
            </thead>
            <tbody>
              ${txRows}
            </tbody>
          </table>
        </body>
        </html>
      `;

      printWindow.document.write(htmlDoc);
      printWindow.document.close();
    }

    // Open Rent Receipt Modal (v30.0 - Supports Image, PDF, and WhatsApp)
    window.openReceiptModal = function(txId) {
      const tx = appData.transactions.find(x => x.id === txId);
      if (!tx) return;
      const prop = appData.properties.find(p => p.id === tx.propertyId);
      const tenant = appData.tenants.find(t => t.id === tx.tenantId) || appData.tenants.find(t => t.propertyId === tx.propertyId);

      const propName = prop ? prop.name : 'Property';
      const tenantName = tenant ? tenant.name : 'Tenant';
      const mobile = tenant ? tenant.mobile : '';

      document.getElementById('current-receipt-tx-id').value = tx.id;
      document.getElementById('receipt-id-date').textContent = `Receipt No: #${tx.id.toUpperCase()} | Date: ${tx.date}`;
      document.getElementById('receipt-prop').textContent = propName;
      document.getElementById('receipt-tenant').textContent = tenantName;
      document.getElementById('receipt-month').textContent = tx.month;
      document.getElementById('receipt-mode').textContent = tx.paymentMode;
      document.getElementById('receipt-amount').textContent = fmt(tx.amount);
      const depositAmt = tenant ? (tenant.deposit || 0) : 0;
      const recDepEl = document.getElementById('receipt-deposit');
      if (recDepEl) recDepEl.textContent = fmt(depositAmt);

      if (prop && prop.isPartnership && prop.p1Name !== prop.p2Name) {
        document.getElementById('receipt-split-info').textContent = `Partnership: ${prop.p1Name} (${fmt(tx.p1Share)}) | ${prop.p2Name} (${fmt(tx.p2Share)})`;
      } else {
        const ownerName = (appData.owner && appData.owner.name) || 'Jagdishbhai Dudhat';
        document.getElementById('receipt-split-info').textContent = `Owner: ${ownerName} (100% Self-Owned)`;
      }

      const waMsg = `🧾 *Rent Payment Receipt*%0A-------------------------%0A*Receipt No:* ${tx.id.toUpperCase()}%0A*Date:* ${tx.date}%0A*Property:* ${propName}%0A*Tenant:* ${tenantName}%0A*Month:* ${tx.month}%0A*Amount Paid:* ${fmt(tx.amount)}%0A*Mode:* ${tx.paymentMode}%0A*Security Deposit:* ${fmt(depositAmt)}%0A-------------------------%0AThank you! Your rent payment has been received.`;
      document.getElementById('btn-whatsapp-receipt').href = `https://wa.me/${mobile ? '91' + mobile : ''}?text=${waMsg}`;

      document.getElementById('modal-receipt').classList.remove('hidden');
    };

    // Generate High-Resolution PNG Receipt Image via HTML5 Canvas & Share/Download for WhatsApp (v30.0)
    window.shareOrDownloadReceiptImage = async function() {
      const txId = document.getElementById('current-receipt-tx-id').value;
      const tx = appData.transactions.find(x => x.id === txId);
      if (!tx) return;

      const prop = appData.properties.find(p => p.id === tx.propertyId);
      const tenant = appData.tenants.find(t => t.id === tx.tenantId) || appData.tenants.find(t => t.propertyId === tx.propertyId);
      const ownerName = (appData.owner && appData.owner.name) || 'Jagdishbhai Dudhat';
      const propName = prop ? prop.name : 'Property';
      const tenantName = tenant ? tenant.name : 'Tenant';

      // Create high-DPI canvas (800 x 980)
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 1040;
      const ctx = canvas.getContext('2d');

      // Background
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, 800, 1040);

      // Card Container
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#c7d2fe';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(40, 40, 720, 960, 24);
      ctx.fill();
      ctx.stroke();

      // Top Header Banner inside Card
      const grad = ctx.createLinearGradient(40, 40, 760, 200);
      grad.addColorStop(0, '#4338ca');
      grad.addColorStop(1, '#3730a3');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(40, 40, 720, 160, [24, 24, 0, 0]);
      ctx.fill();

      // Header Text
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.font = 'bold 34px Roboto, sans-serif';
      ctx.fillText('🏢 RENT PAYMENT RECEIPT', 400, 110);

      ctx.fillStyle = '#e0e7ff';
      ctx.font = '20px Roboto, sans-serif';
      ctx.fillText(`Receipt No: #${tx.id.toUpperCase()}  |  Date: ${tx.date}`, 400, 155);

      // Amount Highlight Box
      ctx.fillStyle = '#ecfdf5';
      ctx.strokeStyle = '#6ee7b7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(80, 235, 640, 130, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#047857';
      ctx.font = 'bold 22px Roboto, sans-serif';
      ctx.fillText('TOTAL RENT AMOUNT PAID', 400, 278);

      ctx.fillStyle = '#059669';
      ctx.font = 'bold 48px Roboto, sans-serif';
      ctx.fillText(fmt(tx.amount), 400, 338);

      // Details Rows
      const rows = [
        ['Property:', propName],
        ['Tenant Name:', tenantName],
        ['Rent Month:', tx.month],
        ['Payment Mode:', tx.paymentMode || 'UPI / Cash'],
        ['Security Deposit:', fmt(tenant ? (tenant.deposit || 0) : 0)],
        ['Owner / Manager:', ownerName],
        ['Status:', '✓ PAID']
      ];

      ctx.textAlign = 'left';
      let y = 430;
      rows.forEach(([label, val]) => {
        ctx.fillStyle = '#64748b';
        ctx.font = '22px Roboto, sans-serif';
        ctx.fillText(label, 90, y);

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 23px Roboto, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(String(val), 710, y);
        ctx.textAlign = 'left';

        // Divider line
        ctx.strokeStyle = '#f1f5f9';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(85, y + 22);
        ctx.lineTo(715, y + 22);
        ctx.stroke();

        y += 68;
      });

      // Footer Stamp
      ctx.textAlign = 'center';
      ctx.fillStyle = '#4338ca';
      ctx.font = 'bold 22px Roboto, sans-serif';
      ctx.fillText('Thank you! Your rent payment has been received.', 400, 935);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '16px Roboto, sans-serif';
      ctx.fillText('Generated via Rent Manager System', 400, 970);

      // Convert Canvas to Blob for Web Share API or Direct PNG Download
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        const fileName = `Rent_Receipt_${tx.month}_${tenantName.replace(/\s+/g, '_')}.png`;
        const file = new File([blob], fileName, { type: 'image/png' });

        // If on mobile browser that supports sharing files directly to WhatsApp
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({
              title: 'Rent Payment Receipt',
              text: `${tenantName} - ${propName} (${tx.month}) Rent Receipt`,
              files: [file]
            });
            showToast('Receipt image ready to share!', 'success');
            return;
          } catch (err) {
            // Fallback to download if user cancels share sheet
          }
        }

        // Download PNG directly
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 3000);
        showToast('Receipt PNG downloaded! You can now send it on WhatsApp.', 'success');
      }, 'image/png');
    };

    // Print / Save Clean Single Receipt PDF (v30.0)
    window.printSingleReceiptPDF = function() {
      const txId = document.getElementById('current-receipt-tx-id').value;
      const tx = appData.transactions.find(x => x.id === txId);
      if (!tx) {
        window.print();
        return;
      }
      const prop = appData.properties.find(p => p.id === tx.propertyId);
      const tenant = appData.tenants.find(t => t.id === tx.tenantId) || appData.tenants.find(t => t.propertyId === tx.propertyId);
      const ownerName = (appData.owner && appData.owner.name) || 'Jagdishbhai Dudhat';
      const propName = prop ? prop.name : 'Property';
      const tenantName = tenant ? tenant.name : 'Tenant';

      const w = window.open('', '_blank');
      if (!w) {
        window.print();
        return;
      }

      w.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Rent_Receipt_${tx.month}_${tenantName}</title>
          <style>
            body { font-family: 'Roboto', sans-serif; padding: 30px; background: #f8fafc; color: #0f172a; }
            .receipt-card { max-width: 520px; margin: 0 auto; background: #fff; border: 2px solid #4338ca; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.06); }
            .header { background: #4338ca; color: #fff; padding: 20px; text-align: center; }
            .header h1 { margin: 0; font-size: 22px; }
            .header p { margin: 6px 0 0; font-size: 13px; opacity: 0.9; }
            .amount-box { background: #ecfdf5; border: 1px solid #6ee7b7; margin: 20px; padding: 15px; border-radius: 12px; text-align: center; }
            .amount-box span { display: block; font-size: 12px; color: #047857; font-weight: bold; }
            .amount-box strong { font-size: 28px; color: #059669; }
            .rows { padding: 0 24px 20px; }
            .row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
            .row .lbl { color: #64748b; }
            .row .val { font-weight: bold; color: #0f172a; }
            .footer { background: #f8fafc; padding: 15px; text-align: center; font-size: 12px; color: #4338ca; font-weight: bold; border-top: 1px solid #e2e8f0; }
            .actions { text-align: center; margin-top: 20px; }
            .btn { padding: 10px 20px; background: #4338ca; color: #fff; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; }
            @media print { body { background: #fff; padding: 0; } .actions { display: none; } }
          </style>
        </head>
        <body>
          <div class="receipt-card">
            <div class="header">
              <h1>🏢 Rent Payment Receipt</h1>
              <p>Receipt No: #${tx.id.toUpperCase()} | Date: ${tx.date}</p>
            </div>
            <div class="amount-box">
              <span>Total Rent Amount Paid</span>
              <strong>${fmt(tx.amount)}</strong>
            </div>
            <div class="rows">
              <div class="row"><span class="lbl">Property:</span><span class="val">${propName}</span></div>
              <div class="row"><span class="lbl">Tenant Name:</span><span class="val">${tenantName}</span></div>
              <div class="row"><span class="lbl">Rent Month:</span><span class="val">${tx.month}</span></div>
              <div class="row"><span class="lbl">Payment Mode:</span><span class="val">${tx.paymentMode || 'UPI'}</span></div>
              <div class="row"><span class="lbl">Security Deposit:</span><span class="val">${fmt(tenant ? (tenant.deposit || 0) : 0)}</span></div>
              <div class="row"><span class="lbl">Owner:</span><span class="val">${ownerName}</span></div>
              <div class="row"><span class="lbl">Status:</span><span class="val" style="color:#059669;">✓ PAID</span></div>
            </div>
            <div class="footer">
              Thank you! Your rent payment has been received.
            </div>
          </div>
          <div class="actions">
            <button class="btn" onclick="window.print()">🖨️ Save as PDF / Print</button>
          </div>
        </body>
        </html>
      `);
      w.document.close();
      setTimeout(() => { try { w.focus(); w.print(); } catch(e) {} }, 400);
    };

    // Delete Transaction (v2.0)
    window.deleteTransaction = function(txId) {
      appData.transactions = appData.transactions.filter(t => t.id !== txId);
      saveData();
      if (document.getElementById('dash-recent-list')) renderDashboard();
      if (document.getElementById('all-entries-list')) renderAllEntries();
      showToast('Entry deleted successfully!', 'success');
    };

    // Delete Tenant (v2.0)
    window.deleteTenant = function(tenId) {
      appData.tenants = appData.tenants.filter(t => t.id !== tenId);
      saveData();
      renderTenants();
      renderDashboard();
      showToast('Tenant deleted successfully!', 'success');
    };

    // Export CSV function
    function exportToCSV() {
      const headers = ['ID', 'Date', 'Month', 'Type', 'Property', 'Tenant', 'Category', 'Amount', 'P1_Share', 'P2_Share', 'PaymentMode', 'Remarks'];
      const rows = appData.transactions.map(t => {
        const prop = appData.properties.find(p => p.id === t.propertyId);
        const tenant = appData.tenants.find(x => x.id === t.tenantId);
        return [
          t.id,
          t.date,
          t.month,
          t.type,
          `"${(prop ? prop.name : '').replace(/"/g, '""')}"`,
          `"${(tenant ? tenant.name : '').replace(/"/g, '""')}"`,
          t.category || '',
          t.amount,
          t.p1Share,
          t.p2Share,
          t.paymentMode,
          `"${(t.remarks || '').replace(/"/g, '""')}"`
        ];
      });

      const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `rent_manager_report_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('CSV report downloaded!', 'success');
    }

    // ==================== EVENT LISTENERS ====================
    function initRentManagerApp() {
      loadData();

      // All Entries Page Filter Listeners (entries.html)
      const allSearch = document.getElementById('all-entries-search');
      const allProp = document.getElementById('all-entries-prop-filter');
      const allType = document.getElementById('all-entries-type-filter');
      if (allSearch) allSearch.addEventListener('input', renderAllEntries);
      if (allProp) allProp.addEventListener('change', renderAllEntries);
      if (allType) allType.addEventListener('change', renderAllEntries);

      // Toggle Income / Expense in Entry Form (entry.html)
      const btnIncome = document.getElementById('toggle-type-income');
      const btnExpense = document.getElementById('toggle-type-expense');
      const hiddenType = document.getElementById('entry-type');
      const expCatContainer = document.getElementById('entry-expense-cat-container');

      if (btnIncome && btnExpense && hiddenType && expCatContainer) {
        btnIncome.addEventListener('click', () => {
          hiddenType.value = 'income';
          btnIncome.className = 'py-2.5 text-xs sm:text-sm font-bold rounded-lg text-white bg-emerald-600 shadow-sm transition';
          btnExpense.className = 'py-2.5 text-xs sm:text-sm font-semibold rounded-lg text-slate-600 hover:text-slate-900 transition';
          expCatContainer.classList.add('hidden');
          handlePropertyChangeInEntry();
        });

        btnExpense.addEventListener('click', () => {
          hiddenType.value = 'expense';
          btnExpense.className = 'py-2.5 text-xs sm:text-sm font-bold rounded-lg text-white bg-rose-600 shadow-sm transition';
          btnIncome.className = 'py-2.5 text-xs sm:text-sm font-semibold rounded-lg text-slate-600 hover:text-slate-900 transition';
          expCatContainer.classList.remove('hidden');
          handlePropertyChangeInEntry();
        });

        // Support ?type=expense or ?type=income from URL query string
        try {
          const urlParams = new URLSearchParams(window.location.search);
          if (urlParams.get('type') === 'expense') {
            btnExpense.click();
          }
        } catch (e) {}
      }

      // Expense Category Change listener for custom input
      const expCategorySelect = document.getElementById('entry-expense-category');
      const expCustomInput = document.getElementById('entry-expense-custom');
      if (expCategorySelect && expCustomInput) {
        expCategorySelect.addEventListener('change', (e) => {
          if (e.target.value === '__CUSTOM__') {
            expCustomInput.classList.remove('hidden');
            expCustomInput.focus();
          } else {
            expCustomInput.classList.add('hidden');
            expCustomInput.value = '';
          }
        });
      }

      // Property selection & Amount input change (entry.html)
      const entryPropEl = document.getElementById('entry-property');
      if (entryPropEl) entryPropEl.addEventListener('change', handlePropertyChangeInEntry);
      const entryAmtEl = document.getElementById('entry-amount');
      if (entryAmtEl) entryAmtEl.addEventListener('input', updateLiveSplitPreview);

      // Save Transaction Form (entry.html)
      const formTx = document.getElementById('form-transaction');
      if (formTx) {
        formTx.addEventListener('submit', async (e) => {
          e.preventDefault();
          const type = hiddenType.value;
          const date = document.getElementById('entry-date').value;
          const month = document.getElementById('entry-month').value;
          const propertyId = document.getElementById('entry-property').value;
          const amount = parseFloat(document.getElementById('entry-amount').value) || 0;
          const paymentMode = document.getElementById('entry-payment-mode').value;
          const remarks = document.getElementById('entry-remarks').value;

          const prop = appData.properties.find(p => p.id === propertyId);
          const tenant = appData.tenants.find(t => t.propertyId === propertyId && t.isActive !== false);

          let p1Share = amount;
          let p2Share = 0;
          if (prop && prop.isPartnership) {
            p1Share = Math.round((amount * (prop.p1Share || 50)) / 100);
            p2Share = amount - p1Share;
          }

          const newTx = {
            id: 'tx-' + Date.now(),
            date,
            month,
            type,
            propertyId,
            tenantId: type === 'income' && tenant ? tenant.id : null,
            category: type === 'income' ? 'Rent' : (document.getElementById('entry-expense-category').value === '__CUSTOM__' ? (document.getElementById('entry-expense-custom').value.trim() || 'Other') : document.getElementById('entry-expense-category').value),
            amount,
            p1Share,
            p2Share,
            paymentMode,
            remarks
          };

          appData.transactions.unshift(newTx);
          showToast(`${type === 'income' ? 'Rent' : 'Expense'} entry saved! Updating...`, 'success');
          await saveData();
          window.location.href = 'index.html';
        });
      }

      // Tenant Photo Upload (FileReader to Base64)
      const photoInput = document.getElementById('tenant-photo-input');
      if (photoInput) {
        photoInput.addEventListener('change', (e) => {
          const file = e.target.files[0];
          if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
              const b64 = event.target.result;
              document.getElementById('tenant-photo-data').value = b64;
              document.getElementById('tenant-photo-preview').innerHTML = `<img src="${b64}" class="w-full h-full object-cover">`;
            };
            reader.readAsDataURL(file);
          }
        });
      }

      // Tenant Search
      const tenantSearch = document.getElementById('tenant-search-input');
      if (tenantSearch) {
        tenantSearch.addEventListener('input', (e) => {
          renderTenants(e.target.value);
        });
      }

      // Modals Open/Close
      const btnAddProp = document.getElementById('btn-open-add-property');
      if (btnAddProp) {
        btnAddProp.addEventListener('click', () => {
          document.getElementById('modal-property-title').textContent = 'Add New Property';
          document.getElementById('prop-edit-id').value = '';
          document.getElementById('form-property').reset();

          populatePartnerDropdowns();
          const partCheckbox = document.getElementById('prop-has-partnership');
          const partContainer = document.getElementById('prop-partnership-fields-container');
          const partBadge = document.getElementById('prop-partnership-status-badge');
          partCheckbox.checked = false;
          partContainer.classList.add('hidden');
          partBadge.textContent = 'Self-Owned (100%)';
          partBadge.className = 'text-[10px] font-semibold text-slate-500 bg-white/80 px-2 py-0.5 rounded-md border border-slate-200';

          const p1Sel = document.getElementById('prop-p1-select');
          const p2Sel = document.getElementById('prop-p2-select');
          if (p1Sel && appData.partners[0]) p1Sel.value = appData.partners[0].name;
          if (p2Sel && appData.partners[1]) p2Sel.value = appData.partners[1].name;
          document.getElementById('prop-p1-share').value = 50;
          document.getElementById('prop-p2-share').value = 50;

          const modalDelBtn = document.getElementById('btn-modal-delete-property');
          if (modalDelBtn) modalDelBtn.classList.add('hidden');
          document.getElementById('modal-property').classList.remove('hidden');
        });
      }

      const btnCloseProp = document.getElementById('btn-close-property-modal');
      if (btnCloseProp) {
        btnCloseProp.addEventListener('click', () => {
          document.getElementById('modal-property').classList.add('hidden');
        });
      }

      const btnAddTen = document.getElementById('btn-open-add-tenant');
      if (btnAddTen) btnAddTen.addEventListener('click', openAddTenant);

      const btnCloseTen = document.getElementById('btn-close-tenant-modal');
      if (btnCloseTen) {
        btnCloseTen.addEventListener('click', () => {
          document.getElementById('modal-tenant').classList.add('hidden');
        });
      }

      const btnCloseViewTen = document.getElementById('btn-close-view-tenant');
      if (btnCloseViewTen) {
        btnCloseViewTen.addEventListener('click', () => {
          document.getElementById('modal-view-tenant').classList.add('hidden');
        });
      }

      // Save Property Form
      const formProp = document.getElementById('form-property');
      if (formProp) {
        formProp.addEventListener('submit', (e) => {
          e.preventDefault();
          const editId = document.getElementById('prop-edit-id').value;
          const name = document.getElementById('prop-name').value;
          const type = document.getElementById('prop-type').value;
          const address = document.getElementById('prop-address').value;

          const isPartnership = document.getElementById('prop-has-partnership').checked;
          let p1Name = 'Jagdishbhai Dudhat';
          let p1Share = 100;
          let p2Name = '';
          let p2Share = 0;

          if (isPartnership) {
            const p1Sel = document.getElementById('prop-p1-select');
            const p2Sel = document.getElementById('prop-p2-select');
            p1Name = (p1Sel ? p1Sel.value : '') || 'Partner 1';
            p1Share = parseFloat(document.getElementById('prop-p1-share').value) || 50;
            p2Name = (p2Sel ? p2Sel.value : '') || 'Partner 2';
            p2Share = parseFloat(document.getElementById('prop-p2-share').value) || 50;
          }

          if (editId) {
            const idx = appData.properties.findIndex(p => p.id === editId);
            if (idx !== -1) {
              appData.properties[idx] = { ...appData.properties[idx], name, type, address, isPartnership, p1Name, p1Share, p2Name, p2Share };
            }
            showToast('Property updated successfully!', 'success');
          } else {
            const newProp = {
              id: 'prop-' + Date.now(),
              name, type, address, isPartnership, p1Name, p1Share, p2Name, p2Share
            };
            appData.properties.push(newProp);
            showToast('New property added successfully!', 'success');
          }

          saveData();
          populatePropertyDropdowns();
          renderProperties();
          document.getElementById('modal-property').classList.add('hidden');
        });
      }

      // Save Tenant Form
      const formTen = document.getElementById('form-tenant');
      if (formTen) {
        formTen.addEventListener('submit', (e) => {
          e.preventDefault();
          const editId = document.getElementById('tenant-edit-id').value;
          const name = document.getElementById('tenant-name').value;
          const mobile = document.getElementById('tenant-mobile').value;
          const propertyId = document.getElementById('tenant-property-id').value;
          const address = document.getElementById('tenant-address').value;
          const rent = parseFloat(document.getElementById('tenant-rent').value) || 0;
          const deposit = parseFloat(document.getElementById('tenant-deposit').value) || 0;
          const startDate = document.getElementById('tenant-start-date').value;
          const idProof = document.getElementById('tenant-id-proof').value;
          const photo = document.getElementById('tenant-photo-data').value;

          if (editId) {
            const idx = appData.tenants.findIndex(t => t.id === editId);
            if (idx !== -1) {
              appData.tenants[idx] = { ...appData.tenants[idx], name, mobile, propertyId, address, rent, deposit, startDate, idProof, photo };
            }
            showToast('Tenant updated successfully!', 'success');
          } else {
            const newTenant = {
              id: 'ten-' + Date.now(),
              propertyId, name, mobile, address, rent, deposit, startDate, idProof, photo
            };
            appData.tenants.push(newTenant);
            showToast('New tenant added successfully!', 'success');
          }

          saveData();
          renderTenants();
          document.getElementById('modal-tenant').classList.add('hidden');
        });
      }

      // Report Partner & Year Select Change
      const repPartnerSelect = document.getElementById('report-partner-select');
      if (repPartnerSelect) repPartnerSelect.addEventListener('change', renderReports);
      const repYearSelect = document.getElementById('report-year-select');
      if (repYearSelect) repYearSelect.addEventListener('change', renderReports);

      const btnExportCsv = document.getElementById('btn-export-csv');
      if (btnExportCsv) btnExportCsv.addEventListener('click', exportToCSV);

      // Save Partner Form Submit Listener
      const formPartner = document.getElementById('form-partner');
      if (formPartner) {
        formPartner.addEventListener('submit', (e) => {
          e.preventDefault();
          const editId = document.getElementById('partner-edit-id').value;
          const name = document.getElementById('partner-name').value.trim();
          const mobile = document.getElementById('partner-mobile').value.trim();

          if (!name) return;
          if (!Array.isArray(appData.partners)) appData.partners = [];

          if (editId) {
            const idx = appData.partners.findIndex(p => p.id === editId);
            if (idx !== -1) {
              const oldName = appData.partners[idx].name;
              appData.partners[idx] = { ...appData.partners[idx], name, mobile };
              appData.properties.forEach(pr => {
                if (pr.p1Name === oldName) pr.p1Name = name;
                if (pr.p2Name === oldName) pr.p2Name = name;
              });
            }
            showToast('Partner details updated!', 'success');
          } else {
            const newPart = {
              id: 'part-' + Date.now(),
              name,
              mobile
            };
            appData.partners.push(newPart);
            showToast('New partner added successfully!', 'success');
          }

          saveData();
          populatePartnerDropdowns();
          renderPartners();
          renderDashboard();
          renderReports();
          document.getElementById('modal-partner').classList.add('hidden');
        });
      }

      // Save Owner Form Submit Listener
      const formOwner = document.getElementById('form-owner');
      if (formOwner) {
        formOwner.addEventListener('submit', (e) => {
          e.preventDefault();
          const name = document.getElementById('owner-name-input').value.trim();
          const mobile = document.getElementById('owner-mobile-input').value.trim();
          if (name) {
            appData.owner = { name, mobile };
            saveData();
            populatePartnerDropdowns();
            renderPartners();
            renderProperties();
            renderDashboard();
            renderReports();
            showToast('Owner profile updated!', 'success');
            document.getElementById('modal-owner').classList.add('hidden');
          }
        });
      }

      // Print Full Report & Export CSV on Settings Page
      const btnPrintFull = document.getElementById('btn-print-full-summary');
      if (btnPrintFull) btnPrintFull.addEventListener('click', printFullReport);
      const btnExportCsvSettings = document.getElementById('btn-export-csv-settings');
      if (btnExportCsvSettings) btnExportCsvSettings.addEventListener('click', exportToCSV);

      // Receipt Modal Close
      const btnCloseReceipt = document.getElementById('btn-close-receipt');
      if (btnCloseReceipt) {
        btnCloseReceipt.addEventListener('click', () => {
          document.getElementById('modal-receipt').classList.add('hidden');
        });
      }

      // Close Drawer or ANY Popup Modal when clicking outside or pressing Escape
      const allOverlayIds = [
        'drawer-backdrop',
        'modal-owner',
        'modal-partner',
        'modal-property',
        'modal-tenant',
        'modal-view-tenant',
        'modal-confirm-delete-property',
        'modal-receipt'
      ];

      allOverlayIds.forEach(overlayId => {
        const overlayEl = document.getElementById(overlayId);
        if (overlayEl) {
          overlayEl.addEventListener('click', (e) => {
            if (e.target === overlayEl) {
              overlayEl.classList.add('hidden');
            }
          });
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          allOverlayIds.forEach(overlayId => {
            const el = document.getElementById(overlayId);
            if (el && !el.classList.contains('hidden')) {
              el.classList.add('hidden');
            }
          });
        }
      });

      // Confirm Delete Property Modal Listeners
      const btnCancelDelProp = document.getElementById('btn-cancel-delete-prop');
      if (btnCancelDelProp) {
        btnCancelDelProp.addEventListener('click', () => {
          document.getElementById('modal-confirm-delete-property').classList.add('hidden');
        });
      }
      const btnConfirmDelProp = document.getElementById('btn-confirm-delete-prop');
      if (btnConfirmDelProp) {
        btnConfirmDelProp.addEventListener('click', () => {
          const propId = document.getElementById('delete-target-prop-id').value;
          if (propId) executePropertyDeletion(propId);
          document.getElementById('modal-confirm-delete-property').classList.add('hidden');
        });
      }
      const btnModalDelProp = document.getElementById('btn-modal-delete-property');
      if (btnModalDelProp) {
        btnModalDelProp.addEventListener('click', () => {
          const propId = document.getElementById('prop-edit-id').value;
          if (propId) {
            document.getElementById('modal-property').classList.add('hidden');
            deleteProperty(propId);
          }
        });
      }

      // Partnership Checkbox Toggle in Property Modal
      const partCheckbox = document.getElementById('prop-has-partnership');
      if (partCheckbox) {
        partCheckbox.addEventListener('change', (e) => {
          const partContainer = document.getElementById('prop-partnership-fields-container');
          const partBadge = document.getElementById('prop-partnership-status-badge');
          if (e.target.checked) {
            partContainer.classList.remove('hidden');
            partBadge.textContent = 'Partnership';
            partBadge.className = 'text-[10px] font-semibold text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-md border border-indigo-200';
          } else {
            partContainer.classList.add('hidden');
            partBadge.textContent = 'Self-Owned (100%)';
            partBadge.className = 'text-[10px] font-semibold text-slate-500 bg-white/80 px-2 py-0.5 rounded-md border border-slate-200';
          }
        });
      }

      // Owner Modal Close
      const btnCloseOwner = document.getElementById('btn-close-owner-modal');
      if (btnCloseOwner) {
        btnCloseOwner.addEventListener('click', () => {
          document.getElementById('modal-owner').classList.add('hidden');
        });
      }

      // JSON Restore Upload
      const inputRestore = document.getElementById('input-restore-json');
      if (inputRestore) {
        inputRestore.addEventListener('change', (e) => {
          const file = e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (ev) => {
            try {
              const imported = JSON.parse(ev.target.result);
              if (imported && Array.isArray(imported.properties) && Array.isArray(imported.transactions)) {
                appData = imported;
                saveData();
                showToast('Backup data restored successfully!', 'success');
              } else {
                showToast('Invalid backup file!', 'error');
              }
            } catch (err) {
              showToast('Error reading file!', 'error');
            }
          };
          reader.readAsText(file);
        });
      }

      // Reset Sample Data
      const btnReset = document.getElementById('btn-reset-sample-data');
      if (btnReset) {
        btnReset.addEventListener('click', () => {
          appData = JSON.parse(JSON.stringify(defaultData));
          saveData();
          showToast('Data reset to defaults!', 'success');
        });
      }
    }

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initRentManagerApp);
} else {
  initRentManagerApp();
}
