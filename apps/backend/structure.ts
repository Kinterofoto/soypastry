import type { StructureResolver } from 'sanity/structure'

/**
 * Estructura personalizada del panel de Sanity Studio
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenido')
    .items([
      // Configuración global (singleton)
      S.listItem()
        .title('Configuración Global')
        .child(
          S.document()
            .schemaType('settings')
            .documentId('settings')
        ),

      S.divider(),

      // Páginas
      S.listItem()
        .title('Páginas')
        .schemaType('page')
        .child(S.documentTypeList('page').title('Páginas')),

      // Productos
      S.listItem()
        .title('Productos')
        .schemaType('product')
        .child(S.documentTypeList('product').title('Productos')),

      // Categorías
      S.listItem()
        .title('Categorías')
        .schemaType('category')
        .child(S.documentTypeList('category').title('Categorías')),

      S.divider(),

      // Layout
      S.listItem()
        .title('Menu')
        .child(
          S.document()
            .schemaType('menu')
            .documentId('menu')
        ),

      S.listItem()
        .title('Footer')
        .child(
          S.document()
            .schemaType('footer')
            .documentId('footer')
        ),
    ])
