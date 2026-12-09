import { listar, comunasDe } from './regiones'

describe('Catálogo de regiones y comunas', () => {
  it('incluye 16 regiones y 346 comunas sin duplicados', () => {
    const regiones = listar()
    const comunas = regiones.flatMap(r => r.comunas)
    expect(regiones.length).toBe(16)
    expect(comunas.length).toBe(346)
    expect(new Set(comunas).size).toBe(346)
  })
  it('asocia Puente Alto y Chillán con sus regiones correctas', () => {
    expect(comunasDe('Región Metropolitana')).toContain('Puente Alto')
    expect(comunasDe('Región de Ñuble')).toContain('Chillán')
    expect(comunasDe('Región del Biobío')).not.toContain('Chillán')
    expect(comunasDe('desconocida')).toEqual([])
  })
})
