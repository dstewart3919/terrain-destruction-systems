import { AVG } from './mats.js';
// Each ground: nine materials [texture, metres per tile, colour it should average], how deep the layers lie, where things grow, its air and gravity.
// Order: surface, topsoil, subsoil, rubble, bedrock, loose dirt, scree on slopes, dry ground, stream beds and hollows.
// rules: slope where rock breaks through, slope where scree lies, strength of stream beds, more or less dry ground, plants, bare patches, loose stones
export const BIOMES = {
  meadow: {
    name: 'Meadow', form: 'valley', g: 9.81, air: 1, grass: 1, tufts: [[.095, .115, .042], [.21, .175, .085], .20], snow: 210,
    mats: [['turf', 3.2, [.104, .114, .044]], ['topsoil', 3.7, [.084, .057, .035]], ['clay', 4.8, [.268, .169, .09]], ['rubble', 4.2, [.176, .151, .118]], ['rock_gneiss', 8.7, [.215, .195, .17]], ['topsoil', 3.7, [.112, .075, .044]], ['path', 3, [.165, .130, .085]], ['drygrass', 1.9, [.145, .122, .05]], ['gravel', 2.6, [.135, .122, .10]]],
    strata: [.55, 2.1, 3.6], dust: [.232, .178, .116], soil: [.092, .064, .042], deep: [.25, .175, .11], rock: [.30, .28, .25], rules: { cliff: .78, scree: .74, stream: 1, alt: -.05, plants: 1, outcrop: .5, stones: 1 },
    sky: { zen: [.10, .23, .52], hor: [.56, .68, .80], gnd: [.16, .15, .10], fog: .00085, cloud: .5 }
  },
  highlands: {
    name: 'Highlands', form: 'hills', g: 9.81, air: 1, grass: 1, tufts: [[.12, .115, .045], [.13, .075, .062], .42], snow: 170,
    mats: [['drygrass', 1.9, [.092, .092, .042]], ['topsoil', 3.7, [.045, .032, .022]], ['soil', 3.2, [.12, .097, .073]], ['rubble', 4.2, [.15, .142, .13]], ['rock_gneiss', 7.5, [.165, .158, .15]], ['topsoil', 3.4, [.062, .044, .031]], ['ballast', 3, [.17, .163, .152]], ['needles', 2.5, [.078, .053, .046]], ['gravel', 2.6, [.10, .094, .082]]],
    strata: [.8, 1.7, 2.7], dust: [.19, .155, .115], soil: [.06, .044, .031], deep: [.15, .12, .09], rock: [.25, .24, .225], rules: { cliff: .72, scree: .70, stream: 1, alt: .10, plants: .9, outcrop: 1, stones: 2 },
    sky: { zen: [.13, .22, .42], hor: [.56, .63, .70], gnd: [.12, .115, .08], fog: .0013, cloud: .85 }
  },
  alpine: {
    name: 'Alpine snow', form: 'valley', g: 9.81, air: 1, grass: 1, snow: -999,
    mats: [['snow', 5.5, [.47, .51, .57]], ['gravel', 2.6, [.125, .12, .112]], ['soil', 3.2, [.14, .12, .10]], ['rubble', 4.2, [.205, .20, .192]], ['rock_gneiss', 8.7, [.18, .177, .177]], ['snow', 3.4, [.32, .335, .36]], ['ballast', 3, [.2, .195, .19]], ['drift', 8, [.42, .465, .53]], ['gravel', 2.6, [.15, .15, .15]]],
    strata: [1.1, 1.9, 3.2], dust: [.46, .49, .53], soil: [.42, .44, .47], deep: [.17, .155, .14], rock: [.28, .275, .27], rules: { cliff: .70, scree: .86, stream: .55, alt: .05, plants: 0, outcrop: .8, stones: 1 },
    sky: { zen: [.07, .19, .52], hor: [.58, .71, .86], gnd: [.33, .36, .41], fog: .0007, cloud: .35 }
  },
  desert: {
    name: 'Desert', form: 'dunes', g: 9.81, air: 1, grass: 0, snow: 9999,
    mats: [['sand', 5.2, [.385, .27, .152]], ['sand', 5.2, [.30, .205, .108]], ['clay', 4.8, [.25, .132, .058]], ['rubble', 4.2, [.285, .215, .135]], ['rock_sandstone', 8.7, [.345, .20, .10]], ['sand', 4.6, [.34, .235, .13]], ['path', 3, [.285, .20, .118]], ['ripples', 2.7, [.35, .245, .137]], ['mud', 3.4, [.31, .22, .13]]],
    strata: [.9, 2.4, 3.8], dust: [.37, .275, .175], soil: [.31, .225, .14], deep: [.31, .21, .125], rock: [.36, .27, .18], rules: { cliff: .80, scree: .72, stream: 1, alt: .12, plants: 0, outcrop: .2, stones: 1 },
    sky: { zen: [.13, .27, .54], hor: [.62, .63, .62], gnd: [.24, .18, .12], fog: .0010, cloud: .22 }
  },
  badlands: {
    name: 'Badlands', form: 'canyon', g: 9.81, air: 1, grass: 0, snow: 9999, bands: 1,
    mats: [['path', 3.1, [.245, .137, .080]], ['clay', 4.8, [.24, .12, .068]], ['clay', 4.2, [.30, .175, .105]], ['rubble', 4.2, [.24, .145, .095]], ['rock_banded', 8, [.245, .132, .080]], ['soil', 3, [.20, .105, .062]], ['pavement', 2.9, [.215, .112, .068]], ['clay', 5.4, [.25, .152, .098]], ['mud', 3.4, [.29, .185, .12]]],
    strata: [.5, 1.7, 2.8], dust: [.44, .255, .155], soil: [.34, .19, .115], deep: [.40, .23, .14], rock: [.44, .27, .19], rules: { cliff: .66, scree: .70, stream: 1, alt: 0, plants: 0, outcrop: .5, stones: 2 },
    sky: { zen: [.12, .25, .5], hor: [.66, .63, .60], gnd: [.26, .16, .10], fog: .0010, cloud: .4 }
  },
  volcanic: {
    name: 'Volcanic', form: 'volcano', g: 9.81, air: 1, grass: 0, snow: 9999,
    mats: [['blacksand', 2.6, [.040, .036, .034]], ['ash', 3, [.105, .10, .094]], ['scoria', 2.5, [.098, .046, .030]], ['rubble', 4.2, [.075, .069, .065]], ['rock_basalt', 7.2, [.062, .056, .054]], ['gravel', 2.5, [.056, .050, .047]], ['scoria', 2.7, [.080, .039, .025]], ['ash', 3.4, [.105, .10, .095]], ['gravel', 2.5, [.045, .042, .041]]],
    strata: [.7, 1.6, 2.9], dust: [.15, .14, .132], soil: [.058, .052, .048], deep: [.105, .058, .044], rock: [.095, .085, .08], rules: { cliff: .80, scree: .66, stream: .9, alt: -.02, plants: 0, outcrop: .7, stones: 3 },
    sky: { zen: [.16, .20, .30], hor: [.56, .55, .54], gnd: [.06, .055, .05], fog: .0010, cloud: .8 }
  },
  mars: {
    name: 'Mars', form: 'mesas', g: 3.71, air: .4, grass: 0, snow: 9999, bands: .6, butter: 1,
    mats: [['sand', 5.2, [.27, .143, .078]], ['sand', 5, [.22, .104, .052]], ['clay', 4.8, [.255, .122, .068]], ['rubble', 4.2, [.195, .115, .077]], ['rock_banded', 8, [.235, .125, .078]], ['sand', 4.4, [.24, .118, .060]], ['ballast', 2.8, [.155, .094, .068]], ['pavement', 2.9, [.20, .098, .055]], ['ripples', 2.7, [.225, .122, .070]]],
    strata: [.9, 2, 3.1], dust: [.36, .19, .10], soil: [.24, .118, .06], deep: [.26, .135, .078], rock: [.26, .16, .115], rules: { cliff: .74, scree: .66, stream: .8, alt: .08, plants: 0, outcrop: .5, stones: 4 },
    sky: { zen: [.30, .20, .135], hor: [.60, .405, .265], gnd: [.22, .12, .07], fog: .0011, cloud: 0 }
  },
  moon: {
    name: 'Moon', form: 'craters', g: 1.62, air: 0, grass: 0, snow: 9999,
    mats: [['moon', 12, [.150, .148, .144]], ['topsoil', 4, [.152, .150, .146]], ['topsoil', 4, [.18, .178, .173]], ['rubble', 4.2, [.138, .136, .132]], ['rock', 8.7, [.15, .147, .143]], ['topsoil', 3.6, [.148, .146, .142]], ['gravel', 2.6, [.14, .138, .134]], ['topsoil', 5.5, [.128, .126, .123]], ['topsoil', 4, [.165, .163, .158]]],
    strata: [1.6, 2.8, 4.2], dust: [.27, .265, .26], soil: [.2, .198, .195], deep: [.24, .238, .235], rock: [.27, .268, .265], rules: { cliff: .95, scree: .72, stream: 0, alt: -.1, plants: 0, outcrop: .3, stones: 3 },
    sky: { zen: [.0015, .0016, .002], hor: [.0015, .0016, .002], gnd: [.035, .035, .036], fog: 0, cloud: 0 }
  }
};
// how rough each texture's relief is, in metres, for close-up parallax
export const RELIEF = { turf: .05, grass: .06, drygrass: .06, needles: .03, topsoil: .05, soil: .10, clay: .05, rubble: .12, rock: .10, sand: .02, ripples: .03, blacksand: .02, gravel: .06, ballast: .10, pavement: .05, path: .05, mud: .07, snow: .06, drift: .10, moon: .16, scoria: .05, ash: .01 };
for (const b of Object.values(BIOMES)) b.layers = b.mats.map(([t, m, c]) => ({ t, k: 1 / m, tint: c.map((v, i) => v / AVG[t][i]), rel: (RELIEF[t] ?? .10) }));
