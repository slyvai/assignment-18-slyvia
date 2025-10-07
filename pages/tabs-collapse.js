import { Tabs } from "antd";
import {Collapse} from "antd";
import React from "react";


function App() {
    return (
        <>
            <Tabs defaultActiveKey="1">
                <Tabs.TabPane tab="Profile" key="1">
                    <p>Profile</p>
                </Tabs.TabPane> 
                <Tabs.TabPane tab="Setting" key="2">
                    <p>Settings</p>
                </Tabs.TabPane>
                <Tabs.TabPane tab="Help" key="3">
                    <Collapse>
                        <Collapse.Panel header="FAQ 1" key="1">
                            <p>Help me</p>
                        </Collapse.Panel>
                        <Collapse.Panel header="FAQ 2" key="2">
                            <p> H E L P</p>
                        </Collapse.Panel>
                    </Collapse>
                </Tabs.TabPane>
            </Tabs>
        </>
    )
}

export default App;