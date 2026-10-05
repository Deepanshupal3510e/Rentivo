const permissions = {
  admin: {
    read: true,
    write: false,
    changePermission: false,
    changeTeam: false,
    changeStatus: false,
    creation : true
  },

  manager: {
    read: true,
    write: true,
    changePermission: false,
    changeTeam: true,
    changeStatus: true
  },

  employee: {
    read: true,
    write: false,
    changePermission: false,
    changeTeam: false,
    changeStatus: false
  },
}