/* Atlas FC · Directorio de Academias — datos
 * Fuente: "ACADEMIAS ATLAS FC.xlsx" (formulario de registro, 51 respuestas → 46 academias únicas;
 * las respuestas duplicadas se resolvieron con el registro más reciente) + "Academias-Dic.xlsx" (2 altas: Filial Querétaro, Santa Anita).
 * Se publica solo el contacto de informes y redes. Los datos de responsables y coordinadores no se exponen.
 * lat/lng: aproximadas a la colonia o municipio de la dirección registrada (validar con el link de Maps de cada sede).
 *
 * Llaves por sede: nombre, ciudad, estado, pais, lat, lng, address, map (link de Maps registrado),
 *   phones[], emails[], social { fb, ig, tt, web }, flags[]
 *   (si un campo está vacío se oculta; un flag "alerta: …" que mencione un dato lo oculta en la UI)
 */
window.ACADEMIAS = (function () {
  var MX = 'México';
  function s(nombre, ciudad, estado, lat, lng, address, map, phones, emails, social, flags) {
    return { nombre: nombre, ciudad: ciudad, estado: estado, pais: MX, lat: lat, lng: lng, address: address || '', map: map || '',
      phones: phones || [], emails: emails || [], social: social || {}, flags: flags || [] };
  }
  function x(nombre, ciudad, estado, pais, lat, lng) {
    var o = s(nombre, ciudad, estado, lat, lng); o.pais = pais; return o;
  }
  var G = 'https://maps.app.goo.gl/';
  return {
    cifras: [
      { n: '88', label: 'Academias', desc: 'Escuelas oficiales que entrenan con el plan de trabajo del club y son la primera puerta hacia Fuerzas Básicas.' },
      { n: '4', label: 'Países', desc: '' },
      { n: '25+', label: 'Estados', desc: 'Sedes repartidas por la República para que el camino Rojinegro empiece cerca de casa.' },
      { n: '1', label: 'Metodología', desc: 'Un mismo modelo de juego y formación, de la academia infantil al Primer Equipo.' }
    ],
    tambienEn: [
      { pais: 'Estados Unidos', n: 4 },
      { pais: 'Canadá', n: 1 },
      { pais: 'Colombia', n: 1 }
    ],
    franquicias: { contacto: null, url: '#franquicias' },
    sedes: [
      /* Jalisco */
      s('Academia Atlas FC Tabachines', 'Zapopan', 'Jalisco', 20.7445, -103.3905, 'Enrique Díaz de León 882, col. Villa Belenes, Zapopan, Jal.', '', ['3310406043'], ['atlastabachines@gmail.com'], { ig: 'https://www.instagram.com/atlas.tabachines/', fb: 'https://www.facebook.com/share/1FtGTSmmht/', web: 'https://www.atlastabachines.com' }),
      s('Academia Atlas FC Proyectarte', 'Zapopan', 'Jalisco', 20.741041, -103.39547, 'Av. Periférico Norte 616, Zapopan, Jal.', 'https://maps.google.com/?q=20.741041,-103.395470', ['3338075304'], ['atlasfcproyectarte2016@gmail.com'], { fb: 'https://www.facebook.com/share/1LmA9FvhAN/', tt: 'https://www.tiktok.com/@proyectarte2016' }),
      s('Academia Atlas FC Tesistán', 'Zapopan', 'Jalisco', 20.7905, -103.4705, 'Carretera a Colotlán 555, 45134 Zapopan, Jal.', G + 'tU4MS5myAReAkjkj6', ['3320453481'], ['atlastesistanfc@hotmail.com'], { ig: 'https://www.instagram.com/atlastesistan', fb: 'https://www.facebook.com/share/1DvZRwtMu4/', tt: 'https://www.tiktok.com/@atlastesistanfc' }),
      s('Academia Atlas FC Elite Valle Real', 'Zapopan', 'Jalisco', 20.7452, -103.4318, 'Av. Paseo La Toscana 1001-B, Valle Real, 45019 Zapopan, Jal.', G + 'dGth6vyyCxSbP11n8', ['33 2604 4361'], ['23luisoliva@gmail.com'], { fb: 'https://www.facebook.com/share/18pKzjwRkJ/' }),
      s('Franco Atlas', 'Zapopan', 'Jalisco', 20.7052, -103.4298, 'Francisco Villa 235, col. El Bajío, 45019 Zapopan, Jal.', G + 'DbaWXRmN1GTDvW8dA', ['3331463091'], ['eolin@cfm.edu.mx'], { web: 'https://cfm.edu.mx/' }),
      s('Academia Atlas FC Huentitán (Alco)', 'Guadalajara', 'Jalisco', 20.7255, -103.3105, 'Prol. Volcán Telica, Lomas del Paraíso II, 44250 Guadalajara, Jal.', '', ['3310098419'], ['joseluis_perezmarquez@hotmail.com'], { ig: 'https://www.instagram.com/academia_atlasfc_elite_alco/', fb: 'https://www.facebook.com/p/Academia-Atlas-FC-Elite-Alco-61560717021452/', tt: 'https://www.tiktok.com/@atlas.fc.lite.alc' }),
      s('Academia Atlas FC Revolución', 'Guadalajara', 'Jalisco', 20.6482, -103.3012, 'Unidad Deportiva Horacio Gaytán Serrano, Manuel Romero de Terreros 2814A, col. Jardines de la Paz, Guadalajara, Jal.', G + 'gdDVqmHhqs3sjZJ36', ['3312627257'], ['academia.atlasfc.revolucion@gmail.com'], { fb: 'https://www.facebook.com/share/18qW77n4YK/', tt: 'https://www.tiktok.com/@akdatlas.revolucion' }),
      s('Academia Atlas FC Revolución Expenal', 'Guadalajara', 'Jalisco', 20.6655, -103.3098, 'Calle Gral. Genovevo Rivas Guillén, San Juan Bosco, 44730 Guadalajara, Jal.', G + 'bS31xyd9YcPn9Qyg8', ['3312627257'], ['academia.atlasfc.revolucion@gmail.com'], { fb: 'https://www.facebook.com/share/18qW77n4YK/', tt: 'https://www.tiktok.com/@akdatlas.revolucion' }),
      s('Academia Atlas FC Elite Tucson', 'Guadalajara', 'Jalisco', 20.7048, -103.3552, 'C. Alfonso Cravioto 2280, Jardines Alcalde, 44298 Guadalajara, Jal.', 'https://share.google/O3cj9KWnVomz5A6cv', ['3332501525'], ['atlas_elite_sandoval@hotmail.com'], { fb: 'https://www.facebook.com/academiaatlasfcelitetucson/' }),
      s('Academia Atlas FC Tonalá', 'Tonalá', 'Jalisco', 20.6112, -103.2708, 'Calle Prol. Hidalgo 116, Tateposco, 45420 Tonalá, Jal.', G + 'cjoY16xbFsHpwuiz5', ['3334001085'], ['ing.oswaldocj@gmail.com'], { fb: 'https://www.facebook.com/share/19MhW1KSWJ/', tt: 'https://www.tiktok.com/@atlasfctonala' }),
      s('Atlas FC Santa Anita', 'Tlaquepaque', 'Jalisco', 20.5562, -103.4448, 'Francisco I. Madero 675, Santa Anita, Tlaquepaque, Jal.', G + '6dgroWfGwCGv77r66', ['33 3223 7496'], ['atlasfcstanita@gmail.com'], { ig: 'https://www.instagram.com/atlas.santanita/', fb: 'https://www.facebook.com/profile.php?id=61595652403562' }),
      s('Academia Atlas FC Selectivo', 'Tlaquepaque', 'Jalisco', 20.6165, -103.3305, 'Calle Vicente Guerrero, 45654 San Pedro Tlaquepaque, Jal.', '', ['3312708458', '3339666523'], ['cardenaspaulina784@gmail.com'], { fb: 'https://www.facebook.com/profile.php?id=100095298377839' }),
      s('Academia Atlas Ruso', 'Tlajomulco de Zúñiga', 'Jalisco', 20.5305, -103.3102, 'Carretera a Chapala km 17.6, Jal.', G + 'fnCVeizcmRUab6sC6', ['3312421374'], ['oceguedaalexis@gmail.com'], {}),
      s('Academia Atlas FC Poncitlán', 'Poncitlán', 'Jalisco', 20.3782, -102.9258, 'Infonavit El Romereño, 45957 Poncitlán, Jal.', 'https://share.google/sP2qGlo0tm46d6gq5', ['3327999206'], ['acadatlasponci3@gmail.com'], { fb: 'https://www.facebook.com/share/1AEHFJ6cW7/', tt: 'https://www.tiktok.com/@academia.atlas.po' }),
      s('Academia Atlas FC Ciudad Guzmán', 'Ciudad Guzmán', 'Jalisco', 19.7052, -103.4612, 'Av. Carlos Páez Stille s/n, Estadio Olímpico, Ciudad Guzmán, Jal.', G + 'emnKpsWyD6RLoYUS6', ['3334608932'], ['academiasatlasfc@icloud.com'], { fb: 'https://www.facebook.com/share/19r8FwvTnm/' }),
      s('Academia Atlas FC Vallarta', 'Puerto Vallarta', 'Jalisco', 20.6302, -105.2298, 'Av. Francisco Medina Ascencio s/n, col. Olímpica, Puerto Vallarta, Jal.', '', ['322 109 0242'], ['irisarely060288@outlook.com'], { fb: 'https://www.facebook.com/share/18iL7fPuns/', tt: 'https://www.tiktok.com/@academia.atlas.fc' }),
      /* Ciudad de México */
      s('Academia Atlas FC Parque Hundido', 'Benito Juárez', 'Ciudad de México', 19.3782, -99.1785, 'Jean M. Nattier 2, San Juan, Benito Juárez, CDMX', G + '94LQsNwxZnCx5KP3A', ['5610721034'], ['usportsligas@gmail.com'], { ig: 'https://www.instagram.com/atlasfc_parquehundido', fb: 'https://www.facebook.com/share/1KfUa5FKJw/' }),
      s('Academia Atlas FC Leandro Valle', 'Iztacalco', 'Ciudad de México', 19.3872, -99.0832, 'Av. Javier Rojo Gómez s/n, Agrícola Oriental, Iztacalco, 08500 CDMX', G + 'WiYhpnb7Bvmgrv266', ['+52 56 1057 1326'], ['info.academiascdmx@gmail.com'], { ig: 'https://www.instagram.com/academiaatlasfcleandrovalle/', fb: 'https://www.facebook.com/share/18hUypZSJA/', tt: 'https://www.tiktok.com/@academia.atlasfc', web: 'https://atlasfcleandrovalle.com/' }),
      s('Academia Atlas FC Iztapalapa', 'Iztapalapa', 'Ciudad de México', 19.2985, -99.0298, 'Av. San Francisco Tlaltenco, Desarrollo Urbano Quetzalcóatl, Iztapalapa, 09700 CDMX', G + 'LngdzKC4axd4dxjk7', ['5666600104'], ['eduardomayorga6991@gmail.com'], { ig: 'https://www.instagram.com/atlasfc_iztapalapa', fb: 'https://www.facebook.com/share/1E8Uhb9AZS/', tt: 'https://www.tiktok.com/@atlasfc_iztapalapa' }),
      s('Academia Atlas FC Aragón', 'Gustavo A. Madero', 'Ciudad de México', 19.4832, -99.0795, 'Deportivo Los Galeana, Gustavo A. Madero, 07910 CDMX', G + 'ZDhuPFzW5UpptSMM7', ['5540655970'], ['academia.atlas.aragon@gmail.com'], { fb: 'https://www.facebook.com/profile.php?id=61555963150706', tt: 'https://www.tiktok.com/@atlas.aragon' }),
      /* Estado de México */
      s('Academia Atlas Laurel Tultepec', 'Tultepec', 'Estado de México', 19.6852, -99.1282, 'Matamoros 10, Tultepec, Méx.', G + 'kWhAmwQyZ7f4wmCw7', ['5520224355'], ['taba_laurel@hotmail.com'], {}),
      s('Academia Atlas FC Tultitlán', 'Tultitlán', 'Estado de México', 19.6632, -99.0948, 'Ignacio Zaragoza Mz 24, San Pablo de las Salinas, Tultitlán, Méx.', 'https://share.google/CuMNWAAN8kTpk6D0w', ['55 1835 0038'], ['osal180588@hotmail.com'], { fb: 'https://www.facebook.com/share/151qggJHWGk/' }),
      s('Academia Atlas FC Coacalco', 'Coacalco', 'Estado de México', 19.6302, -99.1002, 'C. 1 Mz 024, Ejidal, 55707 Coacalco de Berriozábal, Méx.', G + 'FKS7TwsbURBaMrvt5', ['5518350038'], ['academiaatlascoacalcofc@gmail.com'], { fb: 'https://www.facebook.com/share/1F5EtS1vWR/' }),
      s('Academia Oficial Atlas Texcoco', 'Texcoco', 'Estado de México', 19.5132, -98.8818, 'Av. Vía Lago 3, col. San Pedro, Texcoco, Méx.', G + 'BxUb9drsd7hdqUWA8', ['5533248277'], ['academiaoficialatlastexcoco@gmail.com'], { ig: 'https://www.instagram.com/atlastexcoco/' }),
      /* Nuevo León */
      s('Academia Atlas FC Apodaca', 'Apodaca', 'Nuevo León', 25.7812, -100.1882, 'Av. Gasoducto Ébanos, Apodaca, N.L.', G + 'kxuo3sAV7H7QJxUo8', ['8118865336'], ['abdy8110459704@gmail.com'], { ig: 'https://www.instagram.com/academia.atlasfc_apodaca_nl', fb: 'https://www.facebook.com/share/19pvk8uWpj/', tt: 'https://www.tiktok.com/@atlas.apodaca.nl' }),
      s('Academia Oficial Atlas FC Cumbres', 'Monterrey', 'Nuevo León', 25.7352, -100.4052, 'Av. Prolongación Ruiz Cortines 2000, Cumbres San Agustín, Monterrey, N.L.', G + 'ikDwWZhZFwymGD957', ['8120526253'], ['hector_hernandezmartinez@hotmail.com'], { ig: 'https://www.instagram.com/atlascumbres.oficial', fb: 'https://www.facebook.com/share/1F32BeRuFB/' }),
      s('Academia Atlas FC Juárez NL', 'Juárez', 'Nuevo León', 25.6498, -100.0952, 'Eventos La Sierra (club deportivo), Carr. a San Mateo, 67294 Juárez, N.L.', G + 'mV6qLYwsr9Vru9nGA', ['8111850052'], ['atlasfcjuareznl@hotmail.com'], { fb: 'https://www.facebook.com/share/1AB84sEHr5/', tt: 'https://www.tiktok.com/@academia.atlas.fc.juarez' }),
      /* Tamaulipas */
      s('Academia Atlas Tampico', 'Tampico', 'Tamaulipas', 22.2705, -97.8705, 'Campo de Medicina UAT, Tampico, Tamps.', G + 'iduABDWzFWHKzCKW8', ['8333279183'], [], { fb: 'https://www.facebook.com/share/1DYWNh1gsL/' }),
      s('Academia Atlas Venalt', 'Altamira', 'Tamaulipas', 22.3932, -97.9382, 'C. 5, Adolfo López Mateos, 89603 Altamira, Tamps.', G + 'es5YxS45VPS5b2y28', ['+52 833 392 3586'], ['atlas.venalt.26@gmail.com'], { fb: 'https://www.facebook.com/share/1CQxRRWXdK/', tt: 'https://www.tiktok.com/@atlas.venalt' }),
      s('Academia Atlas FC Ciudad Victoria', 'Ciudad Victoria', 'Tamaulipas', 23.7362, -99.1462, 'Libramiento Emilio Portes Gil esquina, CP 87037, Ciudad Victoria, Tamps.', G + 'riZk5mjcgij66vQo6', ['8342740925'], ['atlasfcvictoria@gmail.com'], {}),
      s('Academia Atlas Matamoros', 'Matamoros', 'Tamaulipas', 25.8692, -97.5022, 'Práxedes Balboa, 87430 Heroica Matamoros, Tamps.', G + 'zayDVXajcaLKWn9h6', ['8682565754'], ['pyscastillo@outlook.com'], { fb: 'https://www.facebook.com/share/1BthLmGn2z/' }),
      s('Academia Atlas FC JL Reynosa', 'Reynosa', 'Tamaulipas', 26.0649, -98.26983, 'Blvd. Espuela del Ferrocarril, col. Petrolera, Reynosa, Tamps.', 'https://maps.apple.com/?ll=26.064900,-98.269830&q=Boulevard%20Espuelas%20del%20Ferrocarril', ['8992251355'], ['jesymar1011011980@gmail.com'], { fb: 'https://www.facebook.com/share/1EnZTY6AJz/' }),
      /* Resto de la República */
      s('Academia Atlas Colima', 'Villa de Álvarez', 'Colima', 19.2672, -103.7372, 'Av. Prolongación Hidalgo 926, col. Arboledas del Carmen, Villa de Álvarez, Col.', G + 'y2TKSmiX7Cuk9xAA6', ['3121209312'], ['selvy.esposito@gmail.com'], { ig: 'https://www.instagram.com/golwin.mx', fb: 'https://www.facebook.com/share/1Chsm5vhQS/' }),
      s('Academia Atlas FC Puerto', 'Manzanillo', 'Colima', 19.1102, -104.3302, 'Bulevar Miguel de la Madrid s/n, Salagua, Manzanillo, Col.', G + 'WsXeU2HBQ1m4HfkQ8', ['3141035128'], [], {}, ['alerta: correo registrado con error (Atlasfc_ puerto51@outlokk.com); pendiente de confirmar']),
      s('Academia Atlas Acapulco', 'Acapulco', 'Guerrero', 16.8532, -99.8232, 'Calle Apolonio Castillo s/n, col. Piedra Roja, Acapulco de Juárez, Gro.', '', ['7442673436'], ['davidisraelalarcondominguez@gmail.com'], { fb: 'https://www.facebook.com/share/1F4RHXiwFS/' }),
      s('Academia Atlas FC Tuxtla Gutiérrez', 'Tuxtla Gutiérrez', 'Chiapas', 16.7562, -93.1692, 'Blvd. Belisario Domínguez, campo de fútbol de la Facultad de Ingeniería, Tuxtla Gutiérrez, Chis.', G + 'FWszZFWpQL34oJHa8', ['9611994790'], ['atlastuxtla@gmail.com'], { ig: 'https://www.instagram.com/academiaatlasfctuxtla_', fb: 'https://www.facebook.com/share/1Qn1eau2Ns/', tt: 'https://www.tiktok.com/@academiaatlastuxtla', web: 'https://academiaatlastuxtla.com/' }),
      s('Academia Atlas Morelia', 'Morelia', 'Michoacán', 19.6752, -101.2052, 'Periférico Paseo de la República, col. El Vergel, Morelia, Mich.', G + 'XNXJbyDMge2QEyRE9', ['4439400599'], ['atlasfcundecu@gmail.com'], { fb: 'https://www.facebook.com/share/1MqdTkPNcf/' }),
      s('Academia Atlas FC Hidalgo Michoacán', 'Ciudad Hidalgo', 'Michoacán', 19.6932, -100.5562, 'Carlos Arruza, col. El Mirador, 61174 Ciudad Hidalgo, Mich.', G + '2qi3PujaVzrZ6HTb6', ['4433694988'], ['academiaatlascdh@gmail.com'], { fb: 'https://www.facebook.com/p/Academia-Atlas-FC-Hidalgo-Michoac%C3%A1n-Filial-61552127374466/' }),
      s('Academia Atlas Chihuahua', 'Chihuahua', 'Chihuahua', 28.6353, -106.0889, 'Cancha Nogales, Chihuahua, Chih.', G + 'yx7LQvdvAkZPHCgEA', ['6141734522'], ['atlascuu@gmail.com'], { fb: 'https://www.facebook.com/share/1V8FtHofEX/' }),
      s('Academia Atlas FC Durango Maderera', 'Durango', 'Durango', 24.0122, -104.6602, 'Av. Lasalle 715, El Saltito, Durango, Dgo.', '', ['6182305903'], ['atlasmaderera@hotmail.com'], { ig: 'https://www.instagram.com/atlasmaderera', fb: 'https://www.facebook.com/share/1CMjFQcBXM/' }),
      s('Rojinegros Laguna', 'Torreón', 'Coahuila', 25.5202, -103.3802, 'Periférico Raúl López Sánchez 9545, Los Viñedos, 27023 Torreón, Coah.', G + '8xENi1ETeaZiwrv3A', ['8713371693'], ['rojinegroslaguna@gmail.com'], { fb: 'https://www.facebook.com/share/1E9eodF9bm/' }),
      s('Academia Atlas FC Filial Querétaro', 'Santiago de Querétaro', 'Querétaro', 20.5718, -100.4012, 'Av. Candiles 12, Club Campestre, 76190 Santiago de Querétaro, Qro.', G + 'QvWaR8Ycm5mB7xTc7', ['4463604413'], ['academiaatlasqueretaro@gmail.com'], {}),
      s('Academia Atlas FC San Juan del Río', 'San Juan del Río', 'Querétaro', 20.3892, -99.9962, 'Unidad Deportiva Maquío, San Juan del Río, Qro.', 'https://share.google/CXCIWSAqY657v92v0', ['5584994717'], ['promofutmm@gmail.com'], { ig: 'https://www.instagram.com/atlassanjuandelriooficial/', fb: 'https://www.facebook.com/share/1Zx4oPbJoi/' }),
      s('Academia Atlas FC Peñón', 'Jonacatepec', 'Morelos', 18.6802, -98.8032, 'Av. San Josemaría Escrivá N, Ex Hacienda de Montefalco, 62930 Jonacatepec de Leandro Valle, Mor.', G + 'NeVt26ybTccbFgqR8', ['735 355 0343'], ['academiafutatlas@elpenon.edu.mx'], { fb: 'https://www.facebook.com/share/1A4XoaAVeu/' }),
      s('Academia Atlas Tlaxcala', 'Panotla', 'Tlaxcala', 19.3172, -98.2702, 'Carr. San Martín Texmelucan–Tlaxcala 720, 90140 Panotla, Tlax.', G + 'EdKiyKR56KsU7k5o8', ['2463323731'], ['academiaatlasfctlaxcala@gmail.com'], { ig: 'https://www.instagram.com/academiaatlasfctlaxcala', fb: 'https://www.facebook.com/share/1FhVqDhLJq/', tt: 'https://www.tiktok.com/@acadefkhid5' }),
      s('Academia Atlas Veracruz', 'Veracruz', 'Veracruz', 19.1402, -96.1902, 'Chilpaya 172 esq. Retamilla, Palmas del Coyol, Veracruz, Ver.', G + 'dkVuSCXFrXh8MnKZ6', ['2292645592'], ['owenhugi123@gmail.com'], {}),
      s('Academia Atlas FC Cancún', 'Cancún', 'Quintana Roo', 21.1432, -86.8582, 'Manzanas 49-50 y 31-32, Región 93, CP 77517, Cancún, Q. Roo', '', ['9981672343'], ['idoloprimero@hotmail.com'], { ig: 'https://www.instagram.com/academiaatlasfccancun/' }),
      s('Academia Atlas FC Cozumel', 'Cozumel', 'Quintana Roo', 20.5092, -86.9502, 'Calle 50 esq. Morelos, campo del DIF, Cozumel, Q. Roo', '', ['9871196497'], ['akdatlascozumel@gmail.com'], { fb: 'https://www.facebook.com/AtlasCozumelOficial/' }),
      /* Internacional */
      x('Academia Atlas Los Ángeles', 'Los Ángeles', 'California', 'Estados Unidos', 34.0522, -118.2437),
      x('Academia Atlas Chicago', 'Chicago', 'Illinois', 'Estados Unidos', 41.8781, -87.6298),
      x('Academia Atlas Houston', 'Houston', 'Texas', 'Estados Unidos', 29.7604, -95.3698),
      x('Academia Atlas Phoenix', 'Phoenix', 'Arizona', 'Estados Unidos', 33.4484, -112.074),
      x('Academia Atlas Toronto', 'Toronto', 'Ontario', 'Canadá', 43.6532, -79.3832),
      x('Academia Atlas Bogotá', 'Bogotá', 'Cundinamarca', 'Colombia', 4.711, -74.0721)
    ]
  };
})();
