/* Atlas FC · Fuerzas Básicas y Academias — dataset del directorio.
   ═══════════════════════════════════════════════════════════════
   ⚠ DATASET SEMILLA. El directorio real (88 sedes) vive en
   directorio-academias.json, que aún no está en el proyecto.
   Cada registro de abajo lleva seed: true — son plazas de ejemplo
   con la nomenclatura del club para poder probar filtros, mapa,
   cascada y geolocalización. Al llegar el JSON: sustituir el array
   `sedes` completo respetando estas llaves y borrar los seed.

   name    · nombre de la academia
   city    · ciudad / zona
   state   · estado (o provincia / departamento)
   country · "México" | "Estados Unidos" | "Canadá" | "Colombia"
   lat/lng · coordenada A NIVEL CIUDAD (suficiente para cercanía)
   address · dirección para el link de Google Maps · "" oculta el campo
   contact · nombre del responsable · "" oculta
   phones  · [] oculta el campo
   emails  · [] oculta
   social  · { fb, ig, x } — solo las llaves que existan
   flags   · ["alerta: …"] — un flag de alerta OCULTA ese dato en la UI
   ═══════════════════════════════════════════════════════════════ */
window.ACADEMIAS = {
  /* Cifras oficiales del brief — independientes del dataset semilla */
  stats: [
    { n: 88, label: "Academias", desc: "Escuelas oficiales que entrenan con el plan de trabajo del club y son la primera puerta hacia Fuerzas B&aacute;sicas." },
    { n: 4,  label: "Pa&iacute;ses" },
    { n: 25, suffix: "+", label: "Estados", desc: "Sedes repartidas por la Rep&uacute;blica para que el camino rojinegro empiece cerca de casa." },
    { n: 1,  label: "Metodolog&iacute;a", desc: "Un mismo modelo de juego y formaci&oacute;n, de la academia infantil al Primer Equipo." }
  ],

  /* Conteos internacionales del brief (se muestran aunque el dataset
     semilla no tenga todas las sedes cargadas) */
  intl: [
    { country: "Estados Unidos", n: 4 },
    { country: "Canad&aacute;",  n: 1 },
    { country: "Colombia",       n: 1 }
  ],

  totalOficial: 88,

  /* Contacto de franquicias · PENDIENTE DE VALIDACIÓN
     Los correos del dataset original son @orlegi.mx y quedan sujetos
     al cambio de propietario. No se publican hasta confirmarse. */
  franquicias: { email: null, pendiente: true },

  sedes: [
    { name: "Academia Atlas Guadalajara", city: "Guadalajara", state: "Jalisco", country: "México", lat: 20.6767, lng: -103.3475, seed: true },
    { name: "Academia Atlas Zapopan", city: "Zapopan", state: "Jalisco", country: "México", lat: 20.7214, lng: -103.3918, seed: true },
    { name: "Academia Atlas Tlaquepaque", city: "Tlaquepaque", state: "Jalisco", country: "México", lat: 20.6409, lng: -103.2938, seed: true },
    { name: "Academia Atlas Tonalá", city: "Tonalá", state: "Jalisco", country: "México", lat: 20.6239, lng: -103.2338, seed: true, flags: ["alerta: enlace de Facebook erróneo en el dataset original"] },
    { name: "Academia Atlas Puerto Vallarta", city: "Puerto Vallarta", state: "Jalisco", country: "México", lat: 20.6534, lng: -105.2253, seed: true },
    { name: "Academia Atlas Ciudad de México", city: "Ciudad de México", state: "Ciudad de México", country: "México", lat: 19.4326, lng: -99.1332, seed: true },
    { name: "Academia Atlas Monterrey", city: "Monterrey", state: "Nuevo León", country: "México", lat: 25.6866, lng: -100.3161, seed: true },
    { name: "Academia Atlas Puebla", city: "Puebla", state: "Puebla", country: "México", lat: 19.0414, lng: -98.2063, seed: true },
    { name: "Academia Atlas Querétaro", city: "Querétaro", state: "Querétaro", country: "México", lat: 20.5888, lng: -100.3899, seed: true },
    { name: "Academia Atlas León", city: "León", state: "Guanajuato", country: "México", lat: 21.1219, lng: -101.6833, seed: true },
    { name: "Academia Atlas Aguascalientes", city: "Aguascalientes", state: "Aguascalientes", country: "México", lat: 21.8853, lng: -102.2916, seed: true },
    { name: "Academia Atlas Morelia", city: "Morelia", state: "Michoacán", country: "México", lat: 19.7008, lng: -101.1844, seed: true },
    { name: "Academia Atlas Culiacán", city: "Culiacán", state: "Sinaloa", country: "México", lat: 24.8091, lng: -107.394, seed: true },
    { name: "Academia Atlas Hermosillo", city: "Hermosillo", state: "Sonora", country: "México", lat: 29.0729, lng: -110.9559, seed: true },
    { name: "Academia Atlas Tijuana", city: "Tijuana", state: "Baja California", country: "México", lat: 32.5149, lng: -117.0382, seed: true },
    { name: "Academia Atlas Mérida", city: "Mérida", state: "Yucatán", country: "México", lat: 20.9674, lng: -89.5926, seed: true },
    { name: "Academia Atlas Veracruz", city: "Veracruz", state: "Veracruz", country: "México", lat: 19.1738, lng: -96.1342, seed: true },
    { name: "Academia Atlas Chihuahua", city: "Chihuahua", state: "Chihuahua", country: "México", lat: 28.6353, lng: -106.0889, seed: true },
    { name: "Academia Atlas Toluca", city: "Toluca", state: "Estado de México", country: "México", lat: 19.2826, lng: -99.6557, seed: true },
    { name: "Academia Atlas Tuxtla Gutiérrez", city: "Tuxtla Gutiérrez", state: "Chiapas", country: "México", lat: 16.7531, lng: -93.1156, seed: true },
    { name: "Academia Atlas Los Ángeles", city: "Los Ángeles", state: "California", country: "Estados Unidos", lat: 34.0522, lng: -118.2437, seed: true },
    { name: "Academia Atlas Chicago", city: "Chicago", state: "Illinois", country: "Estados Unidos", lat: 41.8781, lng: -87.6298, seed: true },
    { name: "Academia Atlas Houston", city: "Houston", state: "Texas", country: "Estados Unidos", lat: 29.7604, lng: -95.3698, seed: true },
    { name: "Academia Atlas Phoenix", city: "Phoenix", state: "Arizona", country: "Estados Unidos", lat: 33.4484, lng: -112.074, seed: true },
    { name: "Academia Atlas Toronto", city: "Toronto", state: "Ontario", country: "Canadá", lat: 43.6532, lng: -79.3832, seed: true },
    { name: "Academia Atlas Bogotá", city: "Bogotá", state: "Cundinamarca", country: "Colombia", lat: 4.711, lng: -74.0721, seed: true }
  ]
};
