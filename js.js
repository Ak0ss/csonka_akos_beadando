function inditTeszt() {
        let adatok = [];
        for (let i = 0; i < 7; i++) {
            adatok.push(Math.floor(Math.random() * 100) + 1);
        }
        document.getElementById('eredetiDiv').innerText = adatok.join(" , ");
        let n = adatok.length;
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n - 1; j++) {
                if (adatok[j] > adatok[j + 1]) {
                    let seged = adatok[j];
                    adatok[j] = adatok[j + 1];
                    adatok[j + 1] = seged;
                }
            }
        }
        document.getElementById('rendezettDiv').innerText = adatok.join(" , ");
    }