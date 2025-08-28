import { Component } from "react";
import Ex01 from "./component/Ex01";
import Ex02 from "./component/Ex02";
import Ex03 from "./component/Ex03";
import Ex07 from "./component/Ex07";

export default class App extends Component {
  render() {
    return (
      <div>
        <Ex01 />
        <Ex02 />
        <Ex03 />
        <Ex07 />
      </div>
    );
  }
}
