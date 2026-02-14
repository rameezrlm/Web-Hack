import React from "react";
import { NavLink } from "react-router-dom";

export default function AdminNav() {
  const linkCls = ({ isActive }) => "px-3 py-2 rounded-md text-sm " + (isActive ? "bg-black text-white" : "border hover:bg-gray-50");
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      <NavLink className={linkCls} to="/admin">Overview</NavLink>
      <NavLink className={linkCls} to="/admin/competitions">Competitions</NavLink>
      <NavLink className={linkCls} to="/admin/registrations">Registrations</NavLink>
      <NavLink className={linkCls} to="/admin/categories">Categories</NavLink>
      <NavLink className={linkCls} to="/admin/support">Support members</NavLink>
    </div>
  );
}
