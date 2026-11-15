// data/barrios.js
// Barrios de Medellín por comuna (Decreto 854 de 2025, Alcaldía de Medellín),
// corregimientos de Medellín y municipios del Valle de Aburrá.
// Se dejaron por fuera las áreas institucionales (universidades, parques, batallones).

const MEDELLIN = {
  'Comuna 1 - Popular': [
    'Popular', 'Santo Domingo Savio No. 1', 'Santo Domingo Savio No. 2', 'La Avanzada', 'Granizal',
    'La Esperanza No. 2', 'Carpinelo', 'Aldea Pablo VI', 'El Compromiso', 'Moscú No. 2', 'San Pablo',
    'Villa Guadalupe',
  ],
  'Comuna 2 - Santa Cruz': [
    'Santa Cruz', 'Playón de los Comuneros', 'La Frontera', 'Pablo VI', 'La Isla', 'La Francia',
    'Andalucía', 'Villa Niza', 'Villa del Socorro', 'Moscú No. 1', 'La Rosa',
  ],
  'Comuna 3 - Manrique': [
    'Las Granjas', 'Campo Valdés No. 2', 'Santa Inés', 'Oriente', 'El Pomar', 'El Raizal', 'La Cruz',
    'Manrique Central No. 2', 'Manrique Oriental', 'Versalles No. 1', 'Versalles No. 2',
    'San José La Cima No. 1', 'San José La Cima No. 2', 'María Cano Carambolas', 'La Salle',
  ],
  'Comuna 4 - Aranjuez': [
    'Aranjuez', 'Berlín', 'San Isidro', 'Palermo', 'Bermejal Los Álamos', 'La Piñuela', 'Las Esmeraldas',
    'Moravia', 'Miranda', 'Brasilia', 'Campo Valdés No. 1', 'Manrique Central No. 1', 'San Pedro', 'Sevilla',
  ],
  'Comuna 5 - Castilla': [
    'Castilla', 'Florencia', 'Las Brisas', 'Téjelo', 'Toscana', 'Boyacá', 'Girardot', 'Héctor Abad Gómez',
    'Belalcázar', 'Tricentenario', 'Caribe', 'El Progreso', 'Alfonso López', 'Francisco Antonio Zea',
  ],
  'Comuna 6 - Doce de Octubre': [
    'Doce de Octubre No. 1', 'Doce de Octubre No. 2', 'El Triunfo', 'El Progreso No. 2', 'Santander',
    'Pedregal', 'Picachito', 'Picacho', 'San Martín de Porres', 'La Esperanza', 'Mirador del Doce', 'Kennedy',
  ],
  'Comuna 7 - Robledo': [
    'Robledo', 'Palenque', 'Villa Flora', 'Bello Horizonte', 'Aures No. 1', 'Aures No. 2', 'El Diamante',
    'Nueva Villa de La Iguaná', 'San Germán', 'La Pilarica', 'Bosques de San Pablo', 'Altamira',
    'López de Mesa', 'Córdoba', 'Olaya Herrera', 'Santa Margarita', 'Fuente Clara', 'Cucaracho', 'Pajarito',
    'Monteclaro',
  ],
  'Comuna 8 - Villa Hermosa': [
    'Villa Hermosa', 'La Mansión', 'San Miguel', 'La Ladera', 'Llanaditas', 'Enciso', 'Los Mangos', 'Sucre',
    'Trece de Noviembre', 'El Pinal', 'La Libertad', 'San Antonio', 'Villatina', 'Las Estancias',
    'Villa Liliam', 'Villa Turbay', 'La Sierra',
  ],
  'Comuna 9 - Buenos Aires': [
    'Buenos Aires', 'Caicedo', 'Alejandro Echavarría', 'Miraflores', 'Los Cerros El Vergel', 'Bomboná No. 2',
    'Barrio de Jesús', 'Ocho de Marzo', 'Juan Pablo II', 'Gerona', 'La Milagrosa', 'Cataluña', 'Loreto',
    'El Salvador', 'Asomadera No. 1', 'Asomadera No. 2', 'Asomadera No. 3',
  ],
  'Comuna 10 - La Candelaria': [
    'La Candelaria', 'El Chagualo', 'Jesús Nazareno', 'Prado', 'San Benito', 'Estación Villa', 'Villa Nueva',
    'Los Ángeles', 'Corazón de Jesús', 'Guayaquil', 'Boston', 'Barrio Colón', 'Bomboná No. 1', 'Calle Nueva',
    'Las Palmas', 'Perpetuo Socorro', 'San Diego',
  ],
  'Comuna 11 - Laureles Estadio': [
    'Laureles', 'Los Colores', 'Carlos E. Restrepo', 'Suramericana', 'Velódromo', 'Florida Nueva', 'Naranjal',
    'Lorena', 'San Joaquín', 'Bolivariana', 'Las Acacias', 'Los Conquistadores', 'La Castellana',
  ],
  'Comuna 12 - La América': [
    'La América', 'Santa Lucía', 'La Floresta', 'El Danubio', 'Campo Alegre', 'Los Pinos', 'Santa Mónica',
    'Barrio Cristóbal', 'Simón Bolívar', 'Santa Teresita', 'Ferrini', 'Calasanz', 'Calasanz Parte Alta',
  ],
  'Comuna 13 - San Javier': [
    'San Javier No. 1', 'San Javier No. 2', 'El Socorro', 'Antonio Nariño', 'Eduardo Santos', 'El Salado',
    'Veinte de Julio', 'Belencito', 'Nuevos Conquistadores', 'Las Independencias', 'El Corazón', 'Betania',
    'Blanquizal', 'El Pesebre', 'Santa Rosa de Lima', 'Metropolitano', 'Los Alcázares', 'La Pradera',
    'Juan XXIII La Quiebra',
  ],
  'Comuna 14 - El Poblado': [
    'El Poblado', 'Barrio Colombia', 'Villa Carlota', 'Castropol', 'Manila', 'Lalinde', 'Las Lomas No. 1',
    'Las Lomas No. 2', 'Altos del Poblado', 'Astorga', 'Patio Bonito', 'La Florida', 'El Tesoro',
    'La Aguacatala', 'Alejandría', 'Los Naranjos', 'Los Balsos No. 1', 'Los Balsos No. 2',
    'Santa María de los Ángeles', 'El Castillo', 'El Diamante No. 2', 'San Lucas',
  ],
  'Comuna 15 - Guayabal': [
    'Guayabal', 'Tenche', 'Trinidad', 'Santa Fe', 'Campo Amor', 'Cristo Rey', 'La Colina', 'El Rodeo',
  ],
  'Comuna 16 - Belén': [
    'Belén', 'Miravalle', 'El Nogal Los Almendros', 'Nueva Villa de Aburrá', 'Las Mercedes', 'Las Violetas',
    'Altavista', 'La Palma', 'La Gloria', 'La Loma de los Bernal', 'La Mota', 'El Rincón', 'La Hondonada',
    'Granada', 'San Bernardo', 'Las Playas', 'Rosales', 'Fátima', 'Los Alpes', 'Diego Echavarría',
  ],
  'Corregimientos de Medellín': [
    'San Sebastián de Palmitas', 'San Cristóbal', 'Altavista (corregimiento)', 'San Antonio de Prado', 'Santa Elena',
  ],
  'Valle de Aburrá (otros municipios)': [
    'Barbosa', 'Girardota', 'Copacabana', 'Bello', 'Itagüí', 'Envigado', 'Sabaneta', 'La Estrella', 'Caldas',
  ],
}

// Lista plana para el desplegable: [{ barrio: 'Robledo', grupo: 'Comuna 7 - Robledo' }, ...]
export const BARRIOS = Object.entries(MEDELLIN).flatMap(([grupo, barrios]) =>
  barrios.map((barrio) => ({ barrio, grupo })),
)
