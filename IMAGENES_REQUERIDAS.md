# 📸 Imágenes Requeridas para el Componente Home

Para que el componente Home funcione correctamente, necesitas agregar las siguientes imágenes en la carpeta:

```
src/assets/images/
```

## Lista de Imágenes Necesarias

### Logo
- ✅ `logo.png` - Logo de CineStar (ya existe)

### Fondos
- ⬜ `background-main.jpg` - Imagen de fondo principal (escena de cine, sala oscura, etc.)

### Banner Principal
- ⬜ `banner-teenage-kraken.jpg` - Imagen del banner destacado (película Teenage Kraken)

### Pósters de Películas (Sugerencias)
- ⬜ `poster-fantastic-four.jpg` - Póster de Fantastic Four
- ⬜ `poster-f1-movie.jpg` - Póster de F1 Movie
- ⬜ `poster-daddy-2.jpg` - Póster de Daddy 2
- ⬜ `poster-lilo-stitch.jpg` - Póster de Lilo & Stitch
- ⬜ `poster-elio.jpg` - Póster de Elio

## Especificaciones Recomendadas

### Fondo Principal (`background-main.jpg`)
- **Resolución**: 1920x1080 o superior
- **Formato**: JPG
- **Contenido**: Escena cinematográfica, sala de cine, o ambiente oscuro elegante

### Banner (`banner-teenage-kraken.jpg`)
- **Resolución**: 1600x900 o superior
- **Formato**: JPG
- **Aspecto**: Horizontal (16:9)

### Pósters
- **Resolución**: 600x900 mínimo
- **Formato**: JPG o PNG
- **Aspecto**: Vertical (2:3 - proporción de póster de cine)

## Cómo Agregar las Imágenes

1. Descarga o crea las imágenes según las especificaciones
2. Renómbralas exactamente como se indica arriba
3. Colócalas en: `src/assets/images/`
4. El componente las cargará automáticamente

## Alternativas Temporales

Si no tienes las imágenes aún, puedes:

1. **Usar placeholders**: Servicios como https://placeholder.com o https://picsum.photos
2. **Buscar imágenes libres**: Unsplash, Pexels, Pixabay
3. **Crear mockups**: Canva, Figma

### Ejemplo con Placeholders

Puedes usar URLs temporales en el código:
```javascript
// Ejemplo temporal
const backgroundMain = 'https://picsum.photos/1920/1080'
const bannerKraken = 'https://picsum.photos/1600/900'
```

## Estado Actual

Verifica que todas las imágenes estén en su lugar antes de ejecutar el proyecto.

```bash
npm run dev
```

¡Una vez agregadas todas las imágenes, el componente Home estará completamente funcional! 🎬
