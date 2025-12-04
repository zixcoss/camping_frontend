import React from 'react'
import { Button } from '../ui/button'
import { Link } from 'react-router'

type Props = {}

const Logo = (props: Props) => {
  return (
    <Button asChild>
      <Link to="/">Logo</Link>
    </Button>
  )
}

export default Logo