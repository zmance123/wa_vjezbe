import express from 'express';
import { nekretnine } from './nekretnine.js';

const router = express.Router();

const ponude = [];

let sljedeci_id = 1;

router.post('/', (req, res) => {
  const podaci = req.body;
  if (!podaci) {
    return res.status(400).json({ message: 'Niste poslali podatke u tijelu zahtjeva.' });
  }

  const kljucevi = Object.keys(podaci);
  if (
    !(
      kljucevi.includes('nekretnina_id') &&
      kljucevi.includes('ime_kupca') &&
      kljucevi.includes('prezime_kupca') &&
      kljucevi.includes('ponudena_cijena') &&
      kljucevi.includes('broj_telefona')
    )
  ) {
    return res.status(400).json({ message: 'Niste poslali sve potrebne podatke za ponudu!' });
  }

  if (!/^\d+$/.test(podaci.nekretnina_id)) {
    return res.status(400).json({ message: 'ID nekretnine mora biti broj.' });
  }

  if (isNaN(podaci.ponudena_cijena) || podaci.ponudena_cijena < 0) {
    return res.status(400).json({ message: 'Ponuđena cijena mora biti broj i ne smije biti negativna.' });
  }

  const nekretnina = nekretnine.find(nekretnina => nekretnina.id == podaci.nekretnina_id);
  if (!nekretnina) {
    return res.status(404).json({ message: 'Nekretnina za koju šaljete ponudu ne postoji.' });
  }
  
  const nova_ponuda = {
    id: sljedeci_id++,
    nekretnina_id: podaci.nekretnina_id,
    ime_kupca: podaci.ime_kupca,
    prezime_kupca: podaci.prezime_kupca,
    ponudena_cijena: podaci.ponudena_cijena,
    broj_telefona: podaci.broj_telefona,
  };
  ponude.push(nova_ponuda);
  return res.status(201).json(nova_ponuda);
});

export default router;
