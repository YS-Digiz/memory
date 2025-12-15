let frutti = ['mela', 'arancia', 'limone', 'banana', 'anguria', 'uva', 'fragola', 'pesca', 'ciliegia', 'ananas', 'kiwi', 'mango', 'pera', 'cocco', 'papaya', 'melone', 'prugna', 'albicocca'];
        let carte = [];
        let scoperta = '';
        let mosse = 0;
        
        function creaGriglia(numero, colonne) {
            carte = [];
            scoperta = '';
            mosse = 0;
            document.getElementById('mosse').innerHTML = 0;
            
            let coppie = numero / 2;
            
            for (let i = 0; i < coppie; i++) {
                carte.push(frutti[i]);
                carte.push(frutti[i]);
            }
            
            for (let i = 0; i < carte.length; i++) {
                let pos = Math.floor(Math.random() * carte.length);
                let temp = carte[i];
                carte[i] = carte[pos];
                carte[pos] = temp;
            }
            
            let html = '';
            for (let i = 0; i < carte.length; i++) {
                html += '<button id="b' + i + '" onclick="gira(' + i + ')">?</button>';
                if ((i + 1) % colonne === 0) html += '<br>';
            }
            document.getElementById('griglia').innerHTML = html;
        }
        
        function gira(n) {
            let btn = document.getElementById('b' + n);
            
            if (btn.innerHTML !== '?') return;
            
            btn.innerHTML = carte[n];
            
            if (scoperta === '') {
                scoperta = n;
            } else {
                mosse++;
                document.getElementById('mosse').innerHTML = mosse;
                
                if (carte[scoperta] === carte[n]) {
                    document.getElementById('b' + scoperta).disabled = true;
                    btn.disabled = true;
                } else {
                    document.getElementById('b' + scoperta).innerHTML = '?';
                    btn.innerHTML = '?';
                }
                scoperta = '';
            }
        }