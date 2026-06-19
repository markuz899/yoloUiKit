import type { Meta, StoryObj } from '@storybook/react'
import { TabGroup, TabList, Tab, TabPanel } from './Tab'

const meta: Meta<typeof TabGroup> = {
  title: 'Components/Tab',
  component: TabGroup,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof TabGroup>

export const Default: Story = {
  render: () => (
    <TabGroup defaultValue="account" className="w-96">
      <TabList>
        <Tab value="account">Account</Tab>
        <Tab value="security">Sicurezza</Tab>
        <Tab value="notifications">Notifiche</Tab>
      </TabList>
      <TabPanel value="account">
        <p className="text-sm text-foreground">Gestisci i dettagli del tuo account.</p>
      </TabPanel>
      <TabPanel value="security">
        <p className="text-sm text-foreground">Impostazioni di sicurezza e password.</p>
      </TabPanel>
      <TabPanel value="notifications">
        <p className="text-sm text-foreground">Preferenze di notifica.</p>
      </TabPanel>
    </TabGroup>
  ),
}

export const WithDisabledTab: Story = {
  render: () => (
    <TabGroup defaultValue="one" className="w-96">
      <TabList>
        <Tab value="one">Attiva</Tab>
        <Tab value="two">Disponibile</Tab>
        <Tab value="three" disabled>Disabilitata</Tab>
      </TabList>
      <TabPanel value="one"><p className="text-sm text-foreground">Contenuto uno.</p></TabPanel>
      <TabPanel value="two"><p className="text-sm text-foreground">Contenuto due.</p></TabPanel>
    </TabGroup>
  ),
}

export const WhiteOnDark: Story = {
  render: () => (
    <div className="bg-primary p-6 rounded-lg w-96">
      <TabGroup defaultValue="home" color="white">
        <TabList className="border-white/20">
          <Tab value="home">Home</Tab>
          <Tab value="explore">Esplora</Tab>
          <Tab value="profile">Profilo</Tab>
        </TabList>
        <TabPanel value="home"><p className="text-sm text-white">Benvenuto.</p></TabPanel>
        <TabPanel value="explore"><p className="text-sm text-white">Esplora i contenuti.</p></TabPanel>
        <TabPanel value="profile"><p className="text-sm text-white">Il tuo profilo.</p></TabPanel>
      </TabGroup>
    </div>
  ),
}
