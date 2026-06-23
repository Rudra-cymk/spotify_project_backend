 const musicModel = require("../models/music.model");
 const albumModel = require("../models/album.model");
const { uploadFile } = require("../services/storage.service");
const jwt = require("jsonwebtoken");

async function createMusic(req, res) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        if (decoded.role !== "artist") {
            return res.status(403).json({
                message: "Forbidden"
            });
        }

        const { title } = req.body;
        const file = req.file;

        const result = await uploadFile(file);

        const music = await musicModel.create({
            uri: result.url,
            title,
            artist: req.user.id
        });

        return res.status(201).json({
            message: "Music created successfully",
            music:{
                id: music._id,
                uri: music.uri,
                title: music.title,
                artist: music.artistt,
            }
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            message: err.message
        });
    }
}

async function createAlbum(req, res) {
     const token = req.cookies.token;
     if(!token){
        return res.status(401).json({ message: "Unauthorized"})
     }
     try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if(decoded.role !== "artist"){
            return res.status(403).json({ message: "you don't have access to create an id"})
        }

          const { title, musicIds } = req.body;
          const album = await albumModel.create({
            title,
            artist: req.user.id,
            music: musicIds,
          })

          res.status(201).json({
            message:" album created successsfully",
            album:{
                id: album._id,
                title: album.title,
                artist: album.artist,
                music: album.music,

            }
          })

     } catch (err) {
        console.log(err);
        return res.status(401).json({ message: "unauthorized"})
     }
}
async function getALLMusics(req, res) {
      const musics = await musicModel.find().populate("artist","username email")
      res.status(200).json({
        message: "Musics fetched successfully",
        musics: musics,
      })
}
async function getALLAlbums(req, res){
    const albums = await albumModel.find().populate("artist","username email").populate("music")
    res.status(200).json({
        message: "Albums fetched successfully",
        albums: albums,
    })
}
async function getAlbumById(req, res) {
    const albumId= req.params.albumId;
    const album = await albumModel.findById(albumId).populate("artist","username email").populate("music")

    return res.status(200).json({
        message:"Album fetched successfully",
        album:album,
        
    })
    
}
module.exports = {createMusic, createAlbum}
 