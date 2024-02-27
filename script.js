function zufallsZahl() {

            let z = Math.random() * 20 + 1;
            z = Math.floor(z);
            return z;
        }

        for (let i = 1; i < 100; i++) {
            let zl = zufallsZahl(20);
            console.log(zl);

        }