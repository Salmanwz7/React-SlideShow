//import useState & makeCaption
import {useState} from "react";
import {makeCaption} from "../../utils/caption"

//recive the props 
export default function LoadSection ({
  photos ,
  setPhotos
}) {
// 1 const state 
  const [dragIndex, setDragIndex] = useState(null)

  /*6 functions (handlefiles - handleDropFiles- loadSample-
  onDragStart - onDragOver - onDropReorder)*/
  // 1:
  function handleFiles(files) {
    const fileArray = Array.from(files)

    const newPhotos = fileArray
    .filter((file) => file.type.startsWith("image/"))
    .map ((file) => ({
      id: crypto.randomUUID() ,
      src: URL.createObjectURL(file) ,
      caption:makeCaption(file.name) ,
      type: "image"
    }))
    
    setPhotos((prev) => [...prev , ...newPhotos])
  }

  //2:
  function handleDropFiles(e) {
    e.preventDefault()

    if(e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files)
    }
  }

  //3: 
  function loadSamplePhotos () {
    if (photos.some((p) => p.type === "css")) return; 

    const samples = [{
      id: crypto.randomUUID() ,
      type:"css" ,
      className: "sample-one" , 
      caption:"Sample One Photo"
    } , 
    {
      id: crypto.randomUUID() ,
      type: "css" ,
      className: "sample-two" ,
      caption: "Sample Two Photo"
    } , 
    {
      id: crypto.randomUUID() ,
      type:"css" ,
      className: "sample-three" ,
      caption: "Sample Three Photo"
    } ]

    setPhotos((prev) => [...prev , ...samples])
  }

  //4:
  function onDragStart(index) {
    setDragIndex(index)

  }

  //5:
  function onDragOver(e) {
    e.preventDefault()

  }

  //6:
  function onDropReorder(index) {
    if (dragIndex === index || dragIndex === null) return;
    //copy the array
    const updated = [...photos]
    const [moved] = updated.splice(dragIndex, 1)

    updated.splice(index, 0 , moved)

    //saving changes
    setPhotos(updated)
    //clear state
    setDragIndex(null)
  }

   //render
    return (
      <section>
        <h2>Load Photos</h2>


        <div className= "load-box"
        onDrop = {handleDropFiles}
        onDragOver={(e) => e.preventDefault()}>

          <p>Drag & Drop Image Files Here</p>

          <input type="file"
          accept = "image/*"
          multiple
          onChange = {(e) => handleFiles(e.target.files)} />

          <button onClick= {loadSamplePhotos}>Load Sample Photos</button>
        </div>

        { photos.length > 0 && (
          <>
            <h3>Uploaded Photos (Drag to reorder)</h3>
            
            <div className= "thumb-list">
              {photos.map((photo, index) => (
                <div
                key = {photo.id}
                className= "thumb-item"
                draggable
                onDragStart={ () => onDragStart(index)}
                onDragOver = {onDragOver}
                onDrop= {() => onDropReorder(index)}
                >
                  {photo.type === "image" ? (<img src= {photo.src} alt= {photo.caption}/>) : (<div className= {`thumb-css ${photo.className}`}/>)}

                  <p>{photo.caption}</p>
                </div>

              ))}</div></>

        )}
      </section>

    )
  

}


























































