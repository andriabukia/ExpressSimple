const express = require('express');
const app = express();
const port = 3000;
const projects = [
    {id:1,name:'project1'},
    {id:2,name:'project2'},
    {id:3,name:'project3'},
    {id:4,name:'project4'},
    {id:5,name:'project5'},

]
app.use((req, res, next) => {
    const time = new Date().toISOString();
    console.log(`${time} ${req.method} ${req.originalUrl}`);
    next();
});
app.get('/',(req,res)=>{
    res.status(200).send("ანდრია ბუკია 16 developer");
})
app.get('/projects',(req,res)=>{
    res.status(200).json({projects})
})
app.get('/user',(req,res)=>{
    res.json({
        name:"andria",
        age:16,
        position:"Dev"
    });
})
app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})



// const express = require('express');
// const app = express();
// const PORT = 3000;

// const items = [
//   { id: 1, name: 'Sword', category: 'Weapon', featured: true },
//   { id: 2, name: 'Shield', category: 'Armor', featured: false }
// ];
// app.use(express.json());
// let nextId = items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
// app.use((req, res, next) => {
//   const timer = new Date().toISOString();
//   console.log(`${timer} ${req.method} ${req.originalUrl}`);
//   next();
// });

// app.get('/items', (req, res) => {
//   let result = items;

//   if (req.query.category) {
//     const targetCategory = String(req.query.category).toLowerCase();
//     result = result.filter(
//       (item) => item.category && item.category.toLowerCase() === targetCategory
//     );
//   }

//   if (req.query.maxPrice !== undefined) {
//     const maxPrice = Number(req.query.maxPrice);
//     if (Number.isNaN(maxPrice)) {
//       return res.status(400).json({ error: 'maxPrice must be a valid number' });
//     }
//     result = result.filter((item) => typeof item.price === 'number' && item.price <= maxPrice);
//   }

//   return res.status(200).json(result);
// });
// app.get('/items/featured', (req, res) => {
//   const featuredItems = items.filter((item) => item.featured);
//   res.status(200).json(featuredItems);
// });

// app.get('/items/:id', (req, res) => {
//   const id = Number(req.params.id);
//   const theItem = items.find((item) => item.id === id);
//   if (!theItem) {
//     return res.status(404).json({ error: `Couldn't find the item with the id: ${req.params.id}` });
//   }


//   return res.status(200).json({ item: theItem });
// });
// app.post('/items', (req, res) => {
//   const { name, category = 'General', price = 0, featured = false } = req.body;

//   if (typeof name !== 'string' || name.trim() === '') {
//     return res.status(400).json({ error: 'Item name is required' });
//   }

//   const newItem = {
//     id: nextId++,
//     name: name.trim(),
//     category,
//     price: Number(price) || 0,
//     featured: Boolean(featured)
//   };

//   items.push(newItem);
//   return res.status(201).json({ item: newItem });
// });
// app.listen(PORT, () => {
//   console.log(`The server is listening on port ${PORT}`);
// });

// const express = require('express')
// const app = express();
// const notes = [
//     {id:1,name:"coke",cool:true},
//     {id:2,name:"pepsi",cool:true},
//     {id:3,name:"red bull",cool:false},
// ]
// const PORT = 3000;
// app.use(express.json());
// app.use((req,res,next)=>{
//     const timer = new Date().toISOString();
//     console.log(`${timer} ${req.method} ${req.url}`);
//     next();
// })
// app.get('/',(req,res)=>{
//     res.send("Server is running");
// })
// app.get('/notes',(req,res)=>{
//     if(req.query.cool === "true"){
//         const completedNotes = notes.filter((note) => note.cool === true);
//         return res.status(200).json(completedNotes);
//     }
//     if (req.query.cool === 'false') {
//     const notCoolNotes = notes.filter((note) => note.cool === false);
//     return res.status(200).json(notCoolNotes);
//   }
//     res.status(200).json(notes);
// })
// app.get('/notes/:id',(req,res)=>{
//     const id = Number(req.params.id);
//     const theNote = notes.find(note => note.id === id);
//     if(!theNote){
//         return res.status(400).json({error: `Note not found on id:${id}`});
//     }
//     return res.status(200).json(theNote);

// })
// let nextId = notes.length ? Math.max(...notes.map((note)=>note.id)) + 1 : 1;
// app.post('/notes',(req,res)=>{
//     if(!req.body.title){
//         return res.status(400).json({error:"Title is required"});
//     }
//     notes.push(
//         {
//             id: nextId++,
//             name:req.body.title.trim(),
//             cool:Boolean(req.body.cool)
//         }
//     )
//     res.status(201).json(notes[nextId])
// })
// app.listen(PORT,()=>{
//     console.log(`server is listening on port ${PORT}`);
// })