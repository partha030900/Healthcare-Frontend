// {
//     title: "Schedule",
//     items: [
//       {
//         title: "Overview",
//         url: `${prefix}`,
//       },
//       {
//         title: "Create Schedule",
//         url: `${prefix}`,
//       },
//     ],
//   },

export interface SidebarItem {
    title: string,
    url: string
}
export interface SidebarGroup {
    title: string,
    items: SidebarItem[]
}

export type SidebarItems = SidebarGroup[]