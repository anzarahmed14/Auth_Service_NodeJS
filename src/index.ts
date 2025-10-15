import app from './app';

const PORT = process.env.port || 4000;

app.listen(PORT,()=>{
    console.log(`Auth service is running on ${PORT}`);
})