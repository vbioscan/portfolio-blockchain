/**
 * INSTRUCCIONES PARA AÑADIR UN NUEVO INFORME:
 * Copia uno de los bloques entre llaves { ... }, pégalo al principio de la lista
 * y rellena sus datos.
 * 
 * - archivoUrl: Ruta a tu PDF guardado en la carpeta 'documentos/' (ej. "documentos/mi-informe.pdf")
 *               o enlace externo (Google Drive, Notion, GitHub).
 * - videoTipo:  Usa "youtube" para enlaces embed de YouTube/Vimeo, o "mp4" si subes un vídeo propio.
 * - videoUrl:   Para YouTube usa el formato "https://www.youtube.com/embed/CODIGO_DEL_VIDEO".
 *               Si aún no tienes vídeo para ese informe, déjalo vacío: "".
 */

const listaDocumentos = [
  {
    id: 1,
    titulo: "Informe 01: Interoperabilidad en Blockchain",
    fecha: "Noviembre 2026",
    categoria: "Arquitectura Blockchain",
    resumen: "Análisis técnico estructurado sobre el problema de los silos aislados, soluciones actuales (Chainlink CCIP, Cosmos IBC, Polkadot XCM), tendencias ZK e impacto en la adopción institucional.",
    archivoUrl: "documentos/informe-interoperabilidad.pdf",
    videoTipo: "youtube",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Sustituye por el enlace embed de tu vídeo
  },
  {
    id: 2,
    titulo: "Informe 02: Implementación de Blockchain en Python",
    fecha: "Noviembre 2026",
    categoria: "Desarrollo & Criptografía",
    resumen: "Documentación del desarrollo de una cadena de bloques desde cero con SHA-256, Proof of Work, firmas digitales ECDSA, mempool y control de doble gasto.",
    archivoUrl: "documentos/informe-blockchain-python.pdf",
    videoTipo: "youtube",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Sustituye por tu vídeo
  },
  {
    id: 3,
    titulo: "Informe 03: Trilema de la Blockchain y Escalabilidad",
    fecha: "Noviembre 2026",
    categoria: "Investigación",
    resumen: "Estudio comparativo entre descentralización, seguridad y escalabilidad, analizando soluciones de Capa 2 (Rollups) y fragmentación (Sharding).",
    archivoUrl: "documentos/informe-trilema.pdf",
    videoTipo: "", // Ejemplo de informe que aún no tiene vídeo subido
    videoUrl: ""
  }
];