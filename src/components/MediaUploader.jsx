import { IKContext, IKUpload } from 'imagekitio-react'
import React, { useRef } from 'react'
import { toast } from 'react-toastify'

export default function MediaUploader({children,type,setProgress,setData}) {
    const ref = useRef(null)
    const authenticator = async () =>{
  try {
    console.log(import.meta.env.VITE_IK_PUBLIC_KEY)
    const res = await fetch(`${import.meta.env.VITE_API_URL}/posts/upload-auth`)
    console.log(res)
    if(!res.ok){
      const errorText = await res.text();
      throw new Error(`request faild with status ${res.status}: ${errorText}`)
    }
    const data = await res.json();
    console.log(data)
    const{signature,expire,token} = data;
    console.log({signature,expire,token})
    return {signature,expire,token};
  } catch (error) {
          throw new Error(`request faild: ${error.message}`)

    
  }
}   
      const handelUploadCoverError = (err)=>{
    console.log(err)
    toast.error("image upload faild!")
  }
    const handelUploadCoverSuccess = (res)=>{
      console.log(res)
      setData(res)
    toast.success("image uploaded!")
  }
  const handelUploadProgress = (progress)=>{
    setProgress(Math.round(progress.loaded/progress.total * 100) )
  }
  return (
            <IKContext publicKey={import.meta.env.VITE_IK_PUBLIC_KEY} urlEndpoint={import.meta.env.VITE_IK_URL_ENDPOINT} authenticator={authenticator} >
          <IKUpload className='hidden' fileName="test-upload.png" onError={handelUploadCoverError} onSuccess={handelUploadCoverSuccess} onUploadProgress={handelUploadProgress} ref={ref} accept={`${type}/*`} />
                      <div onClick={()=>ref.current.click()}>{children}</div>

        </IKContext>
  )
}
