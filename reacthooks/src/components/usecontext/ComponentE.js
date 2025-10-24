import React, {useContext} from 'react'
import ComponentF from './ComponentF'
import { UserContext, ChannelContext } from '../../App'

 function ComponentE(){
  const user=useContext(UserContext);
  const channel=useContext(ChannelContext);
 

    return (
      <div>
        Component E
        <div>
        User value {user}, Channel value {channel}
        </div>

        <ComponentF />
      </div>
    )

}
export default ComponentE

