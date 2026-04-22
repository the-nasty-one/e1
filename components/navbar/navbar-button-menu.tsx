import { AppContext } from '@auxidus/app/app-context'
import { DrawerTrigger } from '@auxidus/components/drawer/drawer-trigger'
import { IconButton } from '@auxidus/components/icon/icon-button/icon-button'
import { MenuIcon } from '@auxidus/components/icon/icons/menu'
import { use } from 'react'

export function NavbarMenuButton() {
    const { renderSidenav } = use(AppContext)

    return (
        <DrawerTrigger drawerContents={(closeDrawer) => renderSidenav({ closeDrawer })}>
            <IconButton color={'grey[800]'} edge={'end'} icon={MenuIcon} size={'medium'} />
        </DrawerTrigger>
    )
}
