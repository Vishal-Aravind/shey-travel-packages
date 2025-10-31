'use client'
import React from 'react'
import usersGlobalStore, { IUsersGlobalStore } from '@/global-store/users-store';
import { Menu, Sidebar } from 'lucide-react';
import SidebarMenuItems from './sidebar-menuitems';

function Header() {
  const {user} = usersGlobalStore() as IUsersGlobalStore;
  const [openSidebar, setOpenSidebar] = React.useState(false);
  return (
    <div className='p-6 flex justify-between items-center bg-primary'>
  {/* Logo */}
  <div>
    <h1 className='text-xl text-white font-bold'>S.H.E.Y</h1>
  </div>

  {/* User + Menu aligned right */}
  <div className='flex items-center gap-5 ml-auto'>
    <h1 className='text-white text-sm'>{user?.name}</h1>
    <Menu
      size={14}
      onClick={() => setOpenSidebar(!openSidebar)}
      className='text-white cursor-pointer'
    />
  </div>

  {openSidebar &&(
  <SidebarMenuItems 
    openSidebar={openSidebar} 
    setOpenSidebar={setOpenSidebar} />
  )}
</div>
  );
}

export default Header;