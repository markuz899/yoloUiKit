import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "outline",
        "ghost",
        "destructive",
        "link",
      ],
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "icon"],
    },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { children: "Click me", variant: "primary" },
};

export const Secondary: Story = {
  args: { children: "Click me", variant: "secondary" },
};

export const Outline: Story = {
  args: { children: "Click me", variant: "white" },
};

export const Destructive: Story = {
  args: { children: "Delete", variant: "text" },
};

export const Loading: Story = {
  args: { children: "Saving…", loading: true },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="auto">Auto</Button>
      <Button size="icon">Icon</Button>
      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
      <Button size="large">Large</Button>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="white">Outline</Button>
      <Button variant="text">Ghost</Button>
      <Button variant="text-underlined">Destructive</Button>
    </div>
  ),
};
