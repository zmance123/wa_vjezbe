import express from 'express';

const router = express.Router();

export const nekretnine = [
  {
    id: 1,
    naziv: 'Stan u centru',
    opis: 'Renovirani dvosobni stan u blizini glavnog trga.',
    cijena: 185000,
    lokacija: 'Pula',
    broj_soba: 2,
    povrsina: 58,
  },
  {
    id: 2,
    naziv: 'Kuća s vrtom',
    opis: 'Samostojeća kuća s okućnicom i garažom.',
    cijena: 320000,
    lokacija: 'Poreč',
    broj_soba: 4,
    povrsina: 145,
  },
  {
    id: 3,
    naziv: 'Garsonijera',
    opis: 'Manji stan, idealan za studente.',
    cijena: 79000,
    lokacija: 'Rovinj',
    broj_soba: 1,
    povrsina: 27,
  },
];

let sljedeci_id = 4;

router.get('/', (req, res) => {
  return res.status(200).json(nekretnine);
});

router.get('/:id', (req, res) => {
  const id_nekretnine = req.params.id;
  if (!/^\d+$/.test(id_nekretnine)) {
    return res.status(400).json({ message: 'ID nekretnine mora biti broj.' });
  }

  const nekretnina = nekretnine.find(nekretnina => nekretnina.id == id_nekretnine);
  if (nekretnina) {
    return res.status(200).json(nekretnina);
  } else {
    return res.status(404).json({ message: 'Nekretnina nije pronađena.' });
  }
});

router.post('/', (req, res) => {
  const podaci = req.body;
  if (!podaci) {
    return res.status(400).json({ message: 'Niste poslali podatke u tijelu zahtjeva.' });
  }

  const kljucevi = Object.keys(podaci);
  if (
    !(
      kljucevi.includes('naziv') &&
      kljucevi.includes('opis') &&
      kljucevi.includes('cijena') &&
      kljucevi.includes('lokacija') &&
      kljucevi.includes('broj_soba') &&
      kljucevi.includes('povrsina')
    )
  ) {
    return res.status(400).json({ message: 'Niste poslali sve potrebne podatke za nekretninu!' });
  }

  if (isNaN(podaci.cijena) || podaci.cijena < 0) {
    return res.status(400).json({ message: 'Cijena nekretnine mora biti broj i ne smije biti negativna.' });
  }

  if (isNaN(podaci.broj_soba) || podaci.broj_soba < 0) {
    return res.status(400).json({ message: 'Broj soba mora biti broj i ne smije biti negativan.' });
  }

  if (isNaN(podaci.povrsina) || podaci.povrsina < 0) {
    return res.status(400).json({ message: 'Površina nekretnine mora biti broj i ne smije biti negativna.' });
  }

  const nova_nekretnina = {
    id: sljedeci_id++,
    naziv: podaci.naziv,
    opis: podaci.opis,
    cijena: podaci.cijena,
    lokacija: podaci.lokacija,
    broj_soba: podaci.broj_soba,
    povrsina: podaci.povrsina,
  };

  nekretnine.push(nova_nekretnina);
  return res.status(201).json(nova_nekretnina);
});

router.put('/:id', (req, res) => {
  const id_nekretnine = req.params.id;
  if (!/^\d+$/.test(id_nekretnine)) {
    return res.status(400).json({ message: 'ID nekretnine mora biti broj.' });
  }

  const nova_nekretnina = req.body;
  if (!nova_nekretnina) {
    return res.status(400).json({ message: 'Niste poslali podatke u tijelu zahtjeva.' });
  }

  const kljucevi = Object.keys(nova_nekretnina);
  if (
    !(
      kljucevi.includes('naziv') &&
      kljucevi.includes('opis') &&
      kljucevi.includes('cijena') &&
      kljucevi.includes('lokacija') &&
      kljucevi.includes('broj_soba') &&
      kljucevi.includes('povrsina')
    )
  ) {
    return res.status(400).json({ message: 'Niste poslali sve potrebne podatke za nekretninu!' });
  }
  if (isNaN(nova_nekretnina.cijena) || nova_nekretnina.cijena < 0) {
    return res.status(400).json({ message: 'Cijena nekretnine mora biti broj i ne smije biti negativna.' });
  }
  if (isNaN(nova_nekretnina.broj_soba) || nova_nekretnina.broj_soba < 0) {
    return res.status(400).json({ message: 'Broj soba mora biti broj i ne smije biti negativan.' });
  }
  if (isNaN(nova_nekretnina.povrsina) || nova_nekretnina.povrsina < 0) {
    return res.status(400).json({ message: 'Površina nekretnine mora biti broj i ne smije biti negativna.' });
  }

  nova_nekretnina.id = id_nekretnine;
  const index = nekretnine.findIndex(nekretnina => nekretnina.id == id_nekretnine);
  if (index !== -1) {
    nekretnine[index] = nova_nekretnina;
    return res.status(200).json(nekretnine[index]);
  } else {
    return res.status(404).json({ message: 'Nekretnina nije pronađena.' });
  }
});

router.patch('/:id', (req, res) => {
  const id_nekretnine = req.params.id;
  if (!/^\d+$/.test(id_nekretnine)) {
    return res.status(400).json({ message: 'ID nekretnine mora biti broj.' });
  }

  const nova_nekretnina = req.body;
  if (!nova_nekretnina) {
    return res.status(400).json({ message: 'Niste poslali podatke u tijelu zahtjeva.' });
  }

  const kljucevi = Object.keys(nova_nekretnina);
  if (kljucevi.includes('cijena') && (isNaN(nova_nekretnina.cijena) || nova_nekretnina.cijena < 0)) {
    return res.status(400).json({ message: 'Cijena nekretnine mora biti broj i ne smije biti negativna.' });
  }

  if (kljucevi.includes('broj_soba') && (isNaN(nova_nekretnina.broj_soba) || nova_nekretnina.broj_soba < 0)) {
    return res.status(400).json({ message: 'Broj soba mora biti broj i ne smije biti negativan.' });
  }

  if (kljucevi.includes('povrsina') && (isNaN(nova_nekretnina.povrsina) || nova_nekretnina.povrsina < 0)) {
    return res.status(400).json({ message: 'Površina nekretnine mora biti broj i ne smije biti negativna.' });
  }

  const index = nekretnine.findIndex(nekretnina => nekretnina.id == id_nekretnine);
  if (index !== -1) {
    nekretnine[index] = { ...nekretnine[index], ...nova_nekretnina };
    return res.status(200).json(nekretnine[index]);
  } else {
    return res.status(404).json({ message: 'Nekretnina nije pronađena.' });
  }
});

router.delete('/:id', (req, res) => {
  const id_nekretnine = req.params.id;
  if (!/^\d+$/.test(id_nekretnine)) {
    return res.status(400).json({ message: 'ID nekretnine mora biti broj.' });
  }
  
  const index = nekretnine.findIndex(nekretnina => nekretnina.id == id_nekretnine);
  if (index !== -1) {
    nekretnine.splice(index, 1);
    return res.status(200).json({ message: 'Nekretnina uspješno obrisana.' });
  } else {
    return res.status(404).json({ message: 'Nekretnina nije pronađena.' });
  }
});

export default router;
