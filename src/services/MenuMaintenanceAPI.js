import apiService from '../APIRequestService/APIService';

export const fetchMenuItems = async () => {
  try {
    const response = await apiService.get('/api1/submenu1');
    console.log('response: ', response);
    if (response.status !== 200) {
      throw new Error(`Error: ${response.status}`);
    }
    if (!response.data || !Array.isArray(response.data)) {
      throw new Error('Unexpected data format, expected an array');
    }
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const addMenuItem = async (formData) => {
  try {
    const payload = {
      menuItemDesc: formData.menuItemDesc,
      menuId: 0,
      itemSeq: formData.itemSeq || 0,
      moduleName: formData.moduleName || "",
      main_menu_action_name: formData.main_menu_action_name || "#",
      main_menu_icon_name: formData.main_menu_icon_name || "fa-circle",
      status: formData.status === "true"
    };
    const response = await apiService.post('/api1/Sec_menuDet/', payload);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateMenuItem = async (id, formData) => {
  try {
    const payload = {
      menuItemId: Number(id),
      menuItemDesc: formData.menuItemDesc,
      menuId: formData.menuId || 0,
      itemSeq: formData.itemSeq || 0,
      moduleName: formData.moduleName || "",
      main_menu_action_name: formData.main_menu_action_name || "#",
      main_menu_icon_name: formData.main_menu_icon_name || "fa-circle",
      status: formData.status === "Enable" || formData.status === true
    };
    const response = await apiService.post('/api1/Sec_menuDet/', payload);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteMenuItem = async (id) => {
  try {
    const response = await apiService.delete(`/api1/menu/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getSubmenuItems = async (id) => {
  try {
    const response = await apiService.get(`/api1/submenu1/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const addSubmenuItem = async (parentMenuId, formData) => {
  try {
    const payload = {
      menuItemDesc: formData.menuItemDesc,
      menuId: Number(parentMenuId),
      itemSeq: formData.itemSeq || 0,
      moduleName: formData.moduleName || "",
      main_menu_action_name: formData.main_menu_action_name || "#",
      main_menu_icon_name: formData.main_menu_icon_name || "fa-circle",
      status: formData.status === "Enable"
    };
    const response = await apiService.post('/api1/Sec_menuDet/', payload);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateSubmenuItem = async (submenuId, formData) => {
  const payload = {
    menuItemId: Number(submenuId),
    menuItemDesc: formData.menuItemDesc,
    menuId: Number(formData.menuId),
    itemSeq: formData.itemSeq || 0,
    moduleName: formData.moduleName || "",
    main_menu_action_name: formData.main_menu_action_name || "#",
    main_menu_icon_name: formData.main_menu_icon_name || "fa-circle",
    status: formData.status === "Enable" || formData.status === true
  };
  try {
    const response = await apiService.post('/api1/Sec_menuDet/', payload);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteSubmenuItem = async (submenuId) => {
  try {
    const response = await apiService.post('/api1/Sec_menuDet/', {
      menuItemId: Number(submenuId)
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getByUsrGrpId = async (usrgrp) => {
    if (!usrgrp) {
        console.error("Error: usrgrp is not defined or is null.");
        return null;
    }
    console.log("Calling getByUsrGrpId with:", usrgrp);
    try {
        const response = await apiService.get(`/api1/getusracces1/${usrgrp}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};