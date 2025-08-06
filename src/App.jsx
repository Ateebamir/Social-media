import "./App.css"
import Header from "./components/Header"
import "bootstrap/dist/css/bootstrap.min.css"
import Footer from "./components/Footer"
import Sidebar from "./components/sidebar"
import Createpost from "./components/Createpost"
import PostList from "./components/postlist"
import { useState } from "react"
import PostListProvider from "./store/post-list-store"
function App() { 

  const [SelectedTab, setSelectedTab] = useState("Home");
  return (
  
    <PostListProvider>
      <div className="app-container">
        <Sidebar SelectedTab={SelectedTab} setSelectedTab={setSelectedTab}></Sidebar>
        <div className="content">
          <Header></Header>
          {SelectedTab === "Home" ? (<PostList></PostList>) : (<Createpost></Createpost>)}
          <Footer></Footer>
        </div>
      </div>
    </PostListProvider>
  );
}

export default App;
