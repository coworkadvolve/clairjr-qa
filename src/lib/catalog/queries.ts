const IMAGE = `{"url": asset->url, "lqip": asset->metadata.lqip, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height}`;
const FILE = `{"url": asset->url, "bytes": asset->size, "filename": asset->originalFilename, "ext": asset->extension}`;
const TABLE = `{title, columns, "rows": rows[]{cells}, note}`;

export const CATEGORIES_QUERY = `*[_type == "productCategory" && defined(slug.current)] | order(group asc, order asc) {
  "slug": slug.current, title, group, section, description, icon, "order": coalesce(order, 0),
  "architecturalAlternatives": coalesce(architecturalAlternatives[]{title, url}, [])
}`;

export const SUMMARIES_QUERY = `*[_type == "product" && defined(slug.current) && count(categories) > 0] | order(name asc) {
  "slug": slug.current, name, kind, line, tagline, brand,
  "categories": categories[]->slug.current,
  "primary": categories[0]->{"slug": slug.current, title, group},
  "photo": photos[0]${IMAGE},
  "mounting": specifications.mounting,
  "optic": specifications.optic,
  "power": specifications.power,
  "codes": itemCodes.rows[].cells[0]
}`;

/** One PDF per range (General Lighting, Wires & Cables). */
export const RANGE_CATALOGUES_QUERY = `*[_type == "rangeCatalogue" && defined(file.asset)] {
  group, title, "file": file${FILE}, "pages": coalesce(pages[]${IMAGE}, [])
}`;

export const PRODUCT_QUERY = `*[_type == "product" && slug.current == $slug][0] {
  "slug": slug.current, name, kind, line, tagline, brand,
  "categories": categories[]->slug.current,
  "primary": categories[0]->{"slug": slug.current, title, group},
  "allCategories": categories[]->{"slug": slug.current, title, group},
  "photo": photos[0]${IMAGE},
  "mounting": specifications.mounting,
  "optic": specifications.optic,
  "power": specifications.power,
  "codes": itemCodes.rows[].cells[0],
  features, specifications, specificationGroups, iconStrip, versions, moreVersionsInCatalogue,
  finishes, lightDistribution, colourTemperatures,
  "photos": photos[]${IMAGE},
  "dimensionDrawings": dimensionDrawings[]${IMAGE},
  "cataloguePages": cataloguePages[]${IMAGE},
  "catalogue": catalogue${FILE},
  "datasheet": datasheet${FILE},
  "documents": documents[]{type, label, "file": file${FILE}},
  intro, featuresTitle,
  "keyFigures": keyFigures[]{value, label},
  "specList": specList[]{label, value},
  "construction": construction[]{layer, detail},
  "itemCodes": itemCodes${TABLE},
  "tables": tables[]${TABLE},
  cataloguePage, cataloguePdfPage,
  "cataloguePageImage": cataloguePageImage${IMAGE},
  datasheetNote,
  "related": related[]->slug.current
}`;
