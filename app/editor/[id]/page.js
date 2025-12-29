import DocumentEditor from "@/app/components/Editor"

export default function EditorPage({ params }) {
  const documentId = params.id
  
  return <DocumentEditor documentId={documentId} />
}

// import DocumentEditor from "@/app/components/Editor"

// const PAPER_SIZES = {
//   'A4': { name: 'A4', width: 210, height: 297, unit: 'mm' },
//   'Letter': { name: 'Letter', width: 216, height: 279, unit: 'mm' },
//   'Legal': { name: 'Legal', width: 216, height: 356, unit: 'mm' },
//   'A3': { name: 'A3', width: 297, height: 420, unit: 'mm' },
//   'A5': { name: 'A5', width: 148, height: 210, unit: 'mm' },
// }

// export default function EditorPage({ params }) {
//   const documentId = params.id
//   console.log(documentId);
//   const paperSize = PAPER_SIZES['A4']

//   return (
//     <DocumentEditor 
//       documentId={documentId}
//       paperSize={paperSize}
//     />
//   )
// }