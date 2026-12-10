// import React from 'react';
import NavBar from '../pages/shared/NavBar';
import Footer from '../pages/shared/Footer';
// import AllEvents from '../pages/Events/AllEvents';
import { Outlet, useNavigation } from 'react-router';
import Loading from '../pages/Loading/Loading';

const EventsLayout = () => {

    const {state} = useNavigation();

    return (
      <div>
        <NavBar></NavBar>
        {/* <AllEvents events={events}></AllEvents> */}
        <div>
          {state == "loading" ? <Loading></Loading> : <Outlet></Outlet>}
        </div>
        <Footer></Footer>
      </div>
    );
};

export default EventsLayout;