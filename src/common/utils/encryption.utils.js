import crypto from 'node:crypto'
export const encryption=(plainText)=>{
    const iv = crypto.randomBytes(16)
const cipher=crypto.createCipheriv("aes-256-cbc",
    Buffer.from("12345678123456781234567812345678"),
    iv)
    let encryptedData=cipher.update(plainText,"utf-8","hex")
    encryptedData+=cipher.final("hex")
    return `${iv.toString("hex")}:${encryptedData}`
}
export const decryption=(encryptedData)=>{
    const[iv,encrypteValues]=encryptedData.split(":")
    const ivBufferLike=Buffer.from(iv,"hex")
const decipher=crypto.createDecipheriv("aes-256-cbc",
    Buffer.from("12345678123456781234567812345678"),ivBufferLike)
    let decryptedValues=decipher.update(encrypteValues,"hex","utf-8")
    decryptedValues+=decipher.final("utf-8")
    return decryptedValues
}