// import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import NavBar from '../pages/shared/NavBar';
import Footer from '../pages/shared/Footer';
import Loading from '../pages/Loading/Loading';

const RootLayout = () => {
    const {state} = useNavigation();
    return (
      <div>
        <NavBar></NavBar>
        <div>
          {state == "loading" ? <Loading></Loading> : <Outlet></Outlet>}
        </div>
        <Footer></Footer>
      </div>
    );
};

export default RootLayout;