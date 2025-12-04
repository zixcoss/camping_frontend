import Navbar from '@/components/navbar/Navbar'
import { Outlet } from 'react-router'

type Props = {}

const LayoutAdmin = (props: Props) => {
  return (
    <main className="container">
      <Navbar />
      <Outlet />
    </main>
  )
}

export default LayoutAdmin