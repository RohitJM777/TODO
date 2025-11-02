import 'bootstrap/dist/css/bootstrap.min.css';
import Container from './Components/Container';
import Heading from './Components/Heading';
import InputField from './Components/InputField';
import ListItems from './Components/ListItems';
import ToDoContextProvider from './Store/ToDoContextProvider';

function App(){
  return <>
  <ToDoContextProvider>
    <Container>
      <Heading />
      <InputField />
      <ListItems/>
    </Container>
  </ToDoContextProvider>
  </>
}

export default App;