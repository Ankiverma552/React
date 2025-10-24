import React from 'react';
import { UserContext, ChannelContext } from '../../App';

function ComponentF() {

    return (
      <div>
        This is last component in our nested component tree
        <UserContext.Consumer>
            {
                username=>{
                    return (
                      <ChannelContext.Consumer>
                        {
                          channel=>{
                           return <div>Usercontext value {username}, Channelcontext value {channel}</div>

                          }
                        }
                      </ChannelContext.Consumer>
                    )
                }
            }
        </UserContext.Consumer>
        
      </div>
    )

}
export default  ComponentF
