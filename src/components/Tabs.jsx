import React from 'react'

const TabsContent = ({ activeTab, children }) => {
  return React.Children.map(children, child =>
    child.props.tabId === activeTab ? child : null
  )
}

const TabsPane = ({ children }) => <>{children}</>

const Tabs = () => null
Tabs.Content = TabsContent
Tabs.Pane = TabsPane

export default Tabs
