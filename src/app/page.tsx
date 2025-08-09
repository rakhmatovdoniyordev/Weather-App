import Home from "../pages/Home/Home"
import { ReactQueryProvider } from "../providers/reactQuery"

export default function Page() {
  return (
    <ReactQueryProvider>
      <Home />
    </ReactQueryProvider>
  )
}