import { Text, View } from 'react-native'
import React, { Component } from 'react'
import Dashboard from './screens/Dashboard'

export class index extends Component {
  render() {
    return (
      <View style={{ flex: 1 }}>
        <Dashboard />
      </View>
    )
  }
}

export default index