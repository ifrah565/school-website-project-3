require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const studentsRoutes = require('./routes/students');
const teachersRoutes = require('./routes/teachers');
const seed = require('./seed');
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors()); app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/students', studentsRoutes);
app.use('/api/teachers', teachersRoutes);
app.get('/', (req,res)=>res.send('Aurora Heights API running'));
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async ()=>{ console.log('Connected to MongoDB'); try{ await seed(); }catch(e){}; app.listen(PORT, ()=>console.log(`Server listening on port ${PORT}`)); })
  .catch(err=>{ console.error(err); process.exit(1); });
