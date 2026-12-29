import heroBraj from './images/hero_braj_vrindavan_1793632395172.jpg';
import heroCorridor from './images/hero_divya_yatra_1793587889227.jpg';
import bankeBihariImg from './images/temple_bankebihari_1793587891230.jpg';
import mahakaleshwarImg from './images/temple_mahakaleshwar_1793587890068.jpg';
import khatuShyamImg from './images/temple_khatushyam_1793587891139.jpg';
import sanwariyaSethImg from './images/temple_sanwariyaseth_1793587891582.jpg';
import kashiVishwanathImg from './images/temple_kashivishwanath_1793587891924.jpg';
import premMandirImg from './images/temple_prem_mandir_1793632396011.jpg';
import radhaRamanImg from './images/temple_radharaman_1793632396400.jpg';
import govardhanImg from './images/braj_govardhan_hill_1793632396628.jpg';

export const BUNDLED_IMAGES = {
  heroBraj,
  heroCorridor,
  premMandir: premMandirImg,
  radhaRaman: radhaRamanImg,
  govardhan: govardhanImg,
  temples: {
    mahakaleshwar: mahakaleshwarImg,
    bankebihari: bankeBihariImg,
    khatushyam: khatuShyamImg,
    sanwariyaseth: sanwariyaSethImg,
    kashivishwanath: kashiVishwanathImg,
  } as Record<string, string>,
};
