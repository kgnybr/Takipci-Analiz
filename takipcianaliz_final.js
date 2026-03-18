(async () => {
    const style = document.createElement('style');
    style.innerHTML = `
        #insta-final-panel { position: fixed; top: 10px; right: 10px; width: 420px; background: #0d1117; color: #c9d1d9; 
                               border: 2px solid #238636; border-radius: 12px; z-index: 10000; padding: 20px; 
                               font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; 
                               box-shadow: 0 8px 24px rgba(0,0,0,0.5); max-height: 90vh; overflow-y: auto; }
        .header { font-weight: 600; font-size: 16px; border-bottom: 1px solid #30363d; padding-bottom: 12px; margin-bottom: 15px; color: #238636; display: flex; justify-content: space-between; align-items: center; }
        #log-area { background: #010409; height: 180px; overflow-y: auto; padding: 12px; font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace; font-size: 11px; border-radius: 6px; color: #39d353; border: 1px solid #30363d; margin-bottom: 10px; }
        .report-section { background: #161b22; padding: 15px; border-radius: 8px; margin-top: 10px; font-size: 13px; display: none; border: 1px solid #30363d; }
        input[type="text"] { width: 100%; background: #0d1117; border: 1px solid #30363d; color: #c9d1d9; padding: 10px; margin-bottom: 10px; border-radius: 6px; box-sizing: border-box; outline: none; }
        input[type="text"]:focus { border-color: #238636; box-shadow: 0 0 0 3px rgba(35,134,54,0.3); }
        button { width: 100%; padding: 12px; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; margin-bottom: 8px; transition: 0.2s; font-size: 13px; }
        .btn-run  { background: #238636; color: #fff; }
        .btn-run:hover  { background: #2ea043; }
        .btn-stop { background: #b62324; color: #fff; display: none; }
        .btn-stop:hover { background: #d93025; }
        .btn-csv  { background: #21262d; color: #c9d1d9; border: 1px solid #30363d; }
        .btn-csv:hover  { background: #30363d; }
        #progress-bar-wrap { background: #21262d; border-radius: 4px; height: 8px; margin-bottom: 10px; display: none; }
        #progress-bar { background: #238636; height: 8px; border-radius: 4px; width: 0%; transition: width 0.4s; }
    `;
    document.head.appendChild(style);

    const panel = document.createElement('div');
    panel.id = 'insta-final-panel';
    panel.innerHTML = `
        <div class="header">Instagram Veri Çekici v17 <span id="close-p" style="cursor:pointer; color: #8b949e;">✕</span></div>
        <div id="log-area">Önce eski CSV dosyanızı yükleyerek başlayabilirsiniz.</div>
        <div id="progress-bar-wrap"><div id="progress-bar"></div></div>
        <div id="report-screen" class="report-section"></div>
        <input type="text" id="target-username" placeholder="Hedef Kullanıcı Adını Buraya Yazın">
        <button class="btn-csv" id="load-csv">📂 ESKİ CSV YÜKLE</button>
        <input type="file" id="file-in" style="display:none" accept=".csv">
        <button class="btn-run" id="start-scan">🚀 ANALİZİ BAŞLAT</button>
        <button class="btn-stop" id="stop-scan">⏹ DURDUR VE SONUÇLARI KAYDET</button>
    `;
    document.body.appendChild(panel);

    const logArea      = document.getElementById('log-area');
    const reportScreen = document.getElementById('report-screen');
    const fileIn       = document.getElementById('file-in');
    const startBtn     = document.getElementById('start-scan');
    const stopBtn      = document.getElementById('stop-scan');
    const progressWrap = document.getElementById('progress-bar-wrap');
    const progressBar  = document.getElementById('progress-bar');

    let oldDataMap = new Map();
    let shouldStop = false;

    const printLog = (msg, type = '') => {
        const div = document.createElement('div');
        if (type === 'err')  div.style.color = '#f85149';
        if (type === 'warn') div.style.color = '#d29922';
        div.innerText = `[${new Date().toLocaleTimeString()}] ${msg}`;
        logArea.appendChild(div);
        logArea.scrollTop = logArea.scrollHeight;
    };

    const setProgress = (current, total) => {
        progressBar.style.width = Math.min(100, Math.round((current / total) * 100)) + '%';
    };

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    const getCSRF = () => {
        const match = document.cookie.split(';').map(c => c.trim()).find(c => c.startsWith('csrftoken='));
        return match ? match.split('=')[1] : '';
    };

    document.getElementById('close-p').onclick = () => panel.remove();
    document.getElementById('load-csv').onclick = () => fileIn.click();

    fileIn.onchange = (e) => {
        const reader = new FileReader();
        reader.onload = (ev) => {
            const rows = ev.target.result.split('\n').filter(l => l.trim() !== "");
            oldDataMap.clear();
            rows.forEach(row => {
                if (row.includes('sep=') || row.includes('---') || row.toLowerCase().includes('username')) return;
                const cols = row.split(',').map(c => c.replace(/"/g, '').trim());
                if (cols[1] && !isNaN(cols[1])) {
                    oldDataMap.set(String(cols[1]), { username: cols[0], id: cols[1], fullName: cols[2] || "", first_seen: cols[3] || "" });
                }
            });
            printLog(`${oldDataMap.size} benzersiz eski kayıt sisteme yüklendi.`);
        };
        reader.readAsText(e.target.files[0]);
    };

    const fetchREST = async (targetId, maxId, count) => {
        const url = `https://www.instagram.com/api/v1/friendships/${targetId}/followers/?count=${count}${maxId ? '&max_id=' + maxId : ''}`;
        const response = await fetch(url, {
            headers: { 'x-ig-app-id': '936619743392459', 'x-csrftoken': getCSRF() }
        });
        if (response.status === 429) return { rateLimited: true };
        if (!response.ok) return { error: response.status };
        const json = await response.json();
        return {
            users: json.users || [],
            hasNextPage: !!json.next_max_id,
            endCursor: json.next_max_id || null,
        };
    };

    const fetchPage = async (targetId, cursor, count) => {
        while (true) {
            if (shouldStop) return null;
            try {
                const result = await fetchREST(targetId, cursor, count);
                if (result.rateLimited) {
                    printLog("Rate limit! 60sn bekleniyor...", "warn");
                    await sleep(60000);
                    continue;
                }
                if (result.error) {
                    printLog(`Hata: ${result.error}, 10sn sonra tekrar...`, "warn");
                    await sleep(10000);
                    continue;
                }
                return result;
            } catch (err) {
                printLog(`İstek hatası: ${err.message}, 10sn sonra tekrar...`, "warn");
                await sleep(10000);
            }
        }
    };

    const finalize = (followers, targetCount, targetUsername) => {
        const today = new Date().toLocaleDateString('tr-TR');
        let finalOutput = [], newFollowers = [], goneFollowers = [];

        followers.forEach((f, id) => {
            const match = oldDataMap.get(id);
            if (!match) newFollowers.push(f.username);
            finalOutput.push({ ...f, first_seen: match ? match.first_seen : today });
        });
        oldDataMap.forEach((u, id) => {
            if (!followers.has(id)) goneFollowers.push(u.username);
        });

        let csvRows = ["sep=,", "Username,ID,Full Name,First Seen Date"];
        finalOutput.forEach(u => csvRows.push(`"${u.username}","${u.id}","${u.fullName}","${u.first_seen}"`));

        const blob = new Blob([csvRows.join("\n")], { type: 'text/csv;charset=utf-8;' });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `${targetUsername}_v17_analiz.csv`;
        a.click();

        const isComplete = followers.size >= targetCount;
        progressBar.style.width = '100%';
        progressBar.style.background = isComplete ? '#238636' : '#d29922';
        printLog(`✅ ${isComplete ? 'Tamamlandı' : 'Durduruldu'}. Bulunan: ${followers.size} / ${targetCount}`);

        reportScreen.style.display = "block";
        reportScreen.innerHTML = `
            <div style="color:#39d353; margin-bottom:8px;"><b>🟢 Yeni Gelenler (${newFollowers.length}):</b><br>${newFollowers.join(', ') || 'Yok'}</div>
            <div style="color:#f85149;"><b>🔴 Gidenler (${goneFollowers.length}):</b><br>${goneFollowers.join(', ') || 'Yok'}</div>
            <div style="margin-top:10px; font-size:11px; color:#8b949e;">Hedef: ${targetCount} | Bulunan: ${followers.size}</div>
        `;
        startBtn.style.display = 'block';
        stopBtn.style.display  = 'none';
    };

    stopBtn.onclick = () => {
        shouldStop = true;
        printLog("⏹ Durdurma sinyali gönderildi...", "warn");
    };

    startBtn.onclick = async () => {
        const targetUsername = document.getElementById('target-username').value.trim();
        if (!targetUsername) return alert("Lütfen bir kullanıcı adı girin!");

        shouldStop = false;
        startBtn.style.display = 'none';
        stopBtn.style.display  = 'block';
        progressWrap.style.display = 'block';
        progressBar.style.background = '#238636';
        progressBar.style.width = '0%';
        reportScreen.style.display = 'none';
        logArea.innerHTML = '';

        printLog(`"${targetUsername}" analiz ediliyor...`);

        let followers = new Map();
        let targetCount = 0, targetId = '';

        try {
            const pRes  = await fetch(`https://www.instagram.com/api/v1/users/web_profile_info/?username=${targetUsername}`, {
                headers: { 'x-ig-app-id': '936619743392459' }
            });
            const pJson = await pRes.json();
            targetId    = pJson.data.user.id;
            targetCount = pJson.data.user.edge_followed_by.count;
            printLog(`Hedef: ${targetCount} takipçi (ID: ${targetId})`);
        } catch (err) {
            printLog("Profil bilgisi alınamadı: " + err.message, 'err');
            startBtn.style.display = 'block';
            stopBtn.style.display  = 'none';
            return;
        }

        const COUNT_SEQUENCE = [50, 50, 24, 35, 12, 48, 20, 50, 50];

        let turNo = 1;
        let zeroStreak = 0;

        outerLoop:
        while (!shouldStop && followers.size < targetCount) {
            const count = COUNT_SEQUENCE[(turNo - 1) % COUNT_SEQUENCE.length];
            printLog(`--- Tur ${turNo} [count=${count}] (${followers.size}/${targetCount}) ---`);

            let cursor = null, pageNo = 0, newInTur = 0, hasNext = true;

            while (hasNext && !shouldStop) {
                const result = await fetchPage(targetId, cursor, count);
                if (result === null) break outerLoop;

                result.users.forEach(u => {
                    const uid = String(u.pk_id || u.pk);
                    if (!followers.has(uid)) {
                        followers.set(uid, {
                            username: u.username,
                            id: uid,
                            fullName: (u.full_name || "").replace(/"/g, "").replace(/,/g, "")
                        });
                        newInTur++;
                    }
                });

                pageNo++;
                setProgress(followers.size, targetCount);
                printLog(`Sayfa ${pageNo} | Toplam: ${followers.size}/${targetCount} | Yeni: ${newInTur}`);

                if (followers.size >= targetCount) break outerLoop;

                hasNext = result.hasNextPage;
                cursor  = result.endCursor;
                if (hasNext) await sleep(1800 + Math.random() * 1500);
            }

            if (shouldStop) break;

            printLog(`Tur ${turNo} bitti. Yeni: ${newInTur} | Eksik: ${targetCount - followers.size}`);

            if (newInTur === 0) {
                zeroStreak++;
                const waitMs = Math.min(10000 * zeroStreak, 60000);
                printLog(`Yeni yok (${zeroStreak}. tur), ${waitMs/1000}sn bekleniyor...`, "warn");
                await sleep(waitMs);
            } else {
                zeroStreak = 0;
                await sleep(5000);
            }

            turNo++;
        }

        finalize(followers, targetCount, targetUsername);
    };
})();