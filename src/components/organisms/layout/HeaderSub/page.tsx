import { ChevronDown, Menu } from "@/icons";
import React from "react";

const HeaderSub = () => {
  return (
    <header>
      <nav>
        <Menu />
        <p>Menu</p>
      </nav>
      <h1>Legalese</h1>
      <nav>
        <p>About</p>
        <p>Search Laws</p>
      </nav>
      <div>
        en <ChevronDown />
      </div>
    </header>
  );
};

export default HeaderSub;
