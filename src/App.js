import './App.css';
import { useEffect } from 'react';
import { useState } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import DeleteIcon from '@mui/icons-material/Delete';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { IconButton } from '@mui/material';
import { FastForward } from '@mui/icons-material';
import EditIcon from '@mui/icons-material/Edit';
function App() {
      const [Details,setDetails]=useState({
        name:"",
        major:"",
        semester:"",
        email:"",  
      })
      const reset =()=>{
        setDetails({
        name:"",
        major:"",
        semester:"",
        email:"",  
      })      }
const [btnCondtion,setBtnCondtion]=useState(true)
const [studentId,setStudentId]=useState()
      const [error,seterror] =useState( {
        name:"",
        major:"",
        semester:"",
        email:"",  
      })
      const detailInput=(event)=>{
        Details.name=event.target.value
        setDetails({...Details})
        console.log(Details)
      }
      const detailInput1=(event)=>{
        Details.major=event.target.value
        setDetails({...Details})
        console.log(Details)
      }
      const detailInput2=(event)=>{
        Details.semester=event.target.value
        setDetails({...Details})
        console.log(Details)
      }
      const detailInput3=(event)=>{
        Details.email=event.target.value
        setDetails({...Details})
        console.log(Details)
      }
   const [staff,setStaff] = useState([])
   const [open, setOpen] =useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  const [Index,setIndex]=useState()



const [students,setStudents]=useState()
async function  getMovies (){
 const url = 'https://studentinfoapi.p.rapidapi.com/students';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'ca7ac31055mshbf6d44b7e6850f3p171fb1jsn09f34abc7362',
		'x-rapidapi-host': 'studentinfoapi.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.json();

  setStudents(result.students)
	console.log(result);
} catch (error) {
	console.error(error);
}
}
useEffect(()=>{
getMovies();
},[])
const validate =()=>{

if(Details.email===""){
  return true
}else if(Details.major===""){
  return true
}else if(Details.name===""){
return true
}else if (Details.semester===""){
return true
}
else{
return false
}}
async function deleteStudents(id)
{
const url = 'https://studentinfoapi.p.rapidapi.com/students/delete/'+id;
const options = {
	method: 'DELETE',
	headers: {
		'x-rapidapi-key': '06f424c3a0msh85b9a519bbddd3ap1d530ajsn2db3dd450e73',
		'x-rapidapi-host': 'studentinfoapi.p.rapidapi.com',
		'Content-Type': 'application/json'
	},
	body: {}
};

try {
	const response = await fetch(url, options);
	const result = await response.text();
   getMovies();
} catch (error) {
	console.error(error);
}
}

async function createstudent(payload) {

const url = 'https://studentinfoapi.p.rapidapi.com/students/add';
const options = {
	method: 'POST',
	headers: {
		'x-rapidapi-key': '06f424c3a0msh85b9a519bbddd3ap1d530ajsn2db3dd450e73',
		'x-rapidapi-host': 'studentinfoapi.p.rapidapi.com',
		'Content-Type': 'application/json'
	},
	body: 
		JSON.stringify(payload)
	
};

    

try {
	const response = await fetch(url, options);
	const result = await response.json();
	reset()
  getMovies()
} catch (error) {
	console.error(error);
}
}
async function update(payload,id) {
  const url = 'https://studentinfoapi.p.rapidapi.com/students/update/'+id;
const options = {
	method: 'PUT',
	headers: {
		'x-rapidapi-key': '06f424c3a0msh85b9a519bbddd3ap1d530ajsn2db3dd450e73',
		'x-rapidapi-host': 'studentinfoapi.p.rapidapi.com',
		'Content-Type': 'application/json'
	},
	body: 
  JSON.stringify(payload)

};


try {
	const response = await fetch(url, options);
	const result = await response.text();
  getMovies()
  setStudentId('')
  setBtnCondtion(!btnCondtion)
  reset()
  alert("value edited successfully")
	console.log(result);
} catch (error) {
	console.error(error);
}
}

const editStudent=(editStudentValue)=>{
  setBtnCondtion(!btnCondtion)
setDetails(editStudentValue)
}

  return (
    <div style={{ backgroundColor: "white" }} className="App">	
    <Stack display={"flex"} flexDirection={"column"} width={"40%"} gap={"40px"}>
        <TextField value={Details.name} onChange={detailInput} type="Text" id="outlined-basic" label="name" variant="outlined" />
        <TextField value={Details.major} onChange={detailInput1} type="Text" id="outlined-basic" label="major" variant="outlined" />
       <TextField value={Details.semester} onChange={detailInput2} type="number" id="outlined-basic" label="semester" variant="outlined" />
       <TextField value={Details.email} onChange={detailInput3} type="Email" id="outlined-basic" label="email" variant="outlined" />

        <Button onClick={()=>{
        if (validate()){
          alert("fill this form")
        }else{
         btnCondtion? createstudent(Details):update(Details,studentId)
          
        }
        }} variant="contained" color="secondary">{btnCondtion?"Creation":"Edit"}</Button>
        </Stack>
         <TableContainer>
      <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
        <TableHead>
          <TableRow>
            <TableCell>name</TableCell>
            <TableCell>major</TableCell>
            <TableCell>semester</TableCell>
            <TableCell>email</TableCell>
            <TableCell>Action</TableCell>
            </TableRow>
        </TableHead>
        <TableBody>
          {staff?.map((row,Index) => (
            <TableRow
              key={row.index}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell >{row.major}</TableCell>
               <TableCell >{row.semester}</TableCell>
              <TableCell >{row.email}</TableCell>
              </TableRow>
             
               
          ))}
        </TableBody>
      </Table>
    </TableContainer>
     <Dialog
        open={open}

        keepMounted
        onClose={handleClose}
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle color="error" >{"Do you want Delete the item "}</DialogTitle>
        <DialogContent>
          <DialogContentText color='BLACK' id="alert-dialog-slide-description">
            confrim ?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={()=>{
            staff.splice(Index,1)
            setOpen(false)
          }}autofocus>YES</Button>
          <Button onClick={handleClose}>NO</Button>
        </DialogActions>
      </Dialog>
      <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
        <TableBody>
          {students && Object.keys(students).map((student) => 
		  {
			return (
            <TableRow
              key={students[student].name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell >{students[student].name}</TableCell>
              <TableCell >{students[student].major}</TableCell>
              <TableCell >{students[student].semester}</TableCell>
              <TableCell >{students[student].email}</TableCell>
              <TableCell >
                <IconButton
                 onClick={()=>{deleteStudents(student)}
            }><DeleteIcon></DeleteIcon></IconButton>
                <IconButton
                 onClick={()=>{ 
                  setStudentId(student)
                  editStudent(students[student])
                 }
            }><EditIcon></EditIcon></IconButton></TableCell>

         
            </TableRow>)
            
		  }
		)}
        </TableBody>
      </Table>

      

    </div>

  );
}

export default App; 