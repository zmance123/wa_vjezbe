import express from 'express';
import fs from 'fs/promises';

const app = express();
app.use(express.json());

app.get('/zaposlenici', async (req, res) => {
  const sortiraj_po_godinama = req.query.sortiraj_po_godinama;
  const pozicija = req.query.pozicija;
  const godine_staža_min = req.query.godine_staža_min;
  const godine_staža_max = req.query.godine_staža_max;

  if (sortiraj_po_godinama && sortiraj_po_godinama !== 'uzlazno' && sortiraj_po_godinama !== 'silazno') {
    return res.status(400).send('Parametar sortiraj_po_godinama mora biti uzlazno ili silazno.');
  }

  if (godine_staža_min && isNaN(godine_staža_min)) {
    return res.status(400).send('Parametar godine_staža_min mora biti broj.');
  }

  if (godine_staža_max && isNaN(godine_staža_max)) {
    return res.status(400).send('Parametar godine_staža_max mora biti broj.');
  }

  try {
    const data = await fs.readFile('data/zaposlenici.json', 'utf8');
    let zaposlenici = JSON.parse(data);

    if (pozicija) {
      zaposlenici = zaposlenici.filter(zaposlenik => zaposlenik.pozicija === pozicija);
    }

    if (godine_staža_min) {
      zaposlenici = zaposlenici.filter(zaposlenik => zaposlenik.godine_staža >= parseInt(godine_staža_min));
    }

    if (godine_staža_max) {
      zaposlenici = zaposlenici.filter(zaposlenik => zaposlenik.godine_staža <= parseInt(godine_staža_max));
    }

    if (sortiraj_po_godinama === 'uzlazno') {
      zaposlenici.sort((a, b) => a.godine_staža - b.godine_staža);
    } else if (sortiraj_po_godinama === 'silazno') {
      zaposlenici.sort((a, b) => b.godine_staža - a.godine_staža);
    }

    if (zaposlenici.length === 0) {
      return res.status(404).send('Nisu pronađeni zaposlenici.');
    }

    res.status(200).send(zaposlenici);
  } catch (error) {
    console.error('Greška prilikom čitanja datoteke:', error);
    res.status(500).send('Greška prilikom čitanja datoteke.');
  }
});

app.get('/zaposlenici/:id', async (req, res) => {
  const id = req.params.id;

  if (isNaN(id)) {
    return res.status(400).send('ID mora biti broj.');
  }

  try {
    const data = await fs.readFile('data/zaposlenici.json', 'utf8');
    const zaposlenici = JSON.parse(data);
    const zaposlenik = zaposlenici.find(zaposlenik => zaposlenik.id == id);

    if (!zaposlenik) {
      return res.status(404).send('Zaposlenik nije pronađen.');
    }

    res.status(200).send(zaposlenik);
  } catch (error) {
    console.error('Greška prilikom čitanja datoteke:', error);
    res.status(500).send('Greška prilikom čitanja datoteke.');
  }
});

app.post('/zaposlenici', async (req, res) => {
  const novi_zaposlenik = req.body;

  if (!novi_zaposlenik || Object.keys(novi_zaposlenik).length === 0) {
    return res.status(400).send('Niste poslali podatke.');
  }

  const kljucevi = Object.keys(novi_zaposlenik);
  if (
    !(
      kljucevi.includes('ime') &&
      kljucevi.includes('prezime') &&
      kljucevi.includes('godine_staža') &&
      kljucevi.includes('pozicija')
    )
  ) {
    return res.status(400).send('Niste poslali sve podatke o zaposleniku.');
  }

  if (typeof novi_zaposlenik.ime !== 'string' || typeof novi_zaposlenik.prezime !== 'string') {
    return res.status(400).send('Ime i prezime moraju biti stringovi.');
  }

  if (typeof novi_zaposlenik.godine_staža !== 'number') {
    return res.status(400).send('Godine staža moraju biti broj.');
  }

  if (typeof novi_zaposlenik.pozicija !== 'string') {
    return res.status(400).send('Pozicija mora biti string.');
  }

  try {
    const data = await fs.readFile('data/zaposlenici.json', 'utf8');
    const zaposlenici = JSON.parse(data);

    const zaposlenik = {
      id: zaposlenici.length + 1,
      ime: novi_zaposlenik.ime,
      prezime: novi_zaposlenik.prezime,
      godine_staža: novi_zaposlenik.godine_staža,
      pozicija: novi_zaposlenik.pozicija,
    };

    zaposlenici.push(zaposlenik);
    await fs.writeFile('data/zaposlenici.json', JSON.stringify(zaposlenici));

    res.status(201).send(zaposlenik);
  } catch (error) {
    console.error('Greška prilikom pohrane u datoteku:', error);
    res.status(500).send('Greška prilikom pohrane u datoteku.');
  }
});

app.listen(3000, () => {
  console.log('Poslužitelj je pokrenut na http://localhost:3000');
});
