/**
 * UI Components Demo Page
 * Trang demo các components trong design system
 */
'use client';

import { Container, Section, HeroSection, ContentSection } from '@/components/layout';
import { H1, H2, H3, Display, Text, Lead, Grid, VStack, HStack } from '@/components/common';
import { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui';

export default function UIDemo() {
    return (
        <div className="min-h-screen">
            {/* Hero Section Demo */}
            <HeroSection variant="muted">
                <Display size="xl">UI Design System</Display>
                <Lead className="mt-6 max-w-3xl mx-auto">
                    Hệ thống thiết kế UI với các components tái sử dụng, design tokens nhất quán,
                    và best practices cho Next.js project.
                </Lead>
                <HStack spacing="sm" className="mt-8 justify-center">
                    <Button size="lg">Get Started</Button>
                    <Button size="lg" variant="outline">View Docs</Button>
                </HStack>
            </HeroSection>

            {/* Typography Demo */}
            <ContentSection>
                <H2 className="mb-8">Typography</H2>

                <VStack spacing="lg">
                    <div>
                        <H1>Heading 1 - Main Page Title</H1>
                        <Text variant="muted">text-4xl md:text-5xl lg:text-6xl</Text>
                    </div>

                    <div>
                        <H2>Heading 2 - Section Title</H2>
                        <Text variant="muted">text-3xl md:text-4xl lg:text-5xl</Text>
                    </div>

                    <div>
                        <H3>Heading 3 - Subsection Title</H3>
                        <Text variant="muted">text-2xl md:text-3xl lg:text-4xl</Text>
                    </div>

                    <div>
                        <Text size="lg">Large body text - For emphasis or introductions</Text>
                        <Text variant="muted">text-lg leading-relaxed</Text>
                    </div>

                    <div>
                        <Text>Base body text - Standard paragraph text</Text>
                        <Text variant="muted">text-base leading-relaxed</Text>
                    </div>

                    <div>
                        <Text size="sm">Small text - For captions or secondary info</Text>
                        <Text variant="muted">text-sm leading-relaxed</Text>
                    </div>
                </VStack>
            </ContentSection>

            {/* Buttons Demo */}
            <Section spacing="lg" variant="muted">
                <Container>
                    <H2 className="mb-8">Buttons</H2>

                    <VStack spacing="md">
                        <div>
                            <Text className="mb-4 font-semibold">Variants</Text>
                            <HStack spacing="sm" className="flex-wrap">
                                <Button variant="default">Default</Button>
                                <Button variant="secondary">Secondary</Button>
                                <Button variant="outline">Outline</Button>
                                <Button variant="ghost">Ghost</Button>
                                <Button variant="link">Link</Button>
                                <Button variant="destructive">Destructive</Button>
                            </HStack>
                        </div>

                        <div>
                            <Text className="mb-4 font-semibold">Sizes</Text>
                            <HStack spacing="sm" className="items-center flex-wrap">
                                <Button size="sm">Small</Button>
                                <Button size="default">Default</Button>
                                <Button size="lg">Large</Button>
                                <Button size="icon">🎨</Button>
                            </HStack>
                        </div>
                    </VStack>
                </Container>
            </Section>

            {/* Cards Demo */}
            <ContentSection>
                <H2 className="mb-8">Cards</H2>

                <Grid cols={3} gap="lg">
                    <Card>
                        <CardHeader>
                            <CardTitle>Card Title</CardTitle>
                            <CardDescription>Card description goes here</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Text>This is the main content of the card. You can put any content here.</Text>
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline" className="w-full">Action</Button>
                        </CardFooter>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Another Card</CardTitle>
                            <CardDescription>With different content</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <VStack spacing="sm">
                                <Text size="sm">✅ Feature 1</Text>
                                <Text size="sm">✅ Feature 2</Text>
                                <Text size="sm">✅ Feature 3</Text>
                            </VStack>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full">Select</Button>
                        </CardFooter>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Image Card</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="aspect-video bg-muted rounded-md flex items-center justify-center mb-4">
                                <Text variant="muted">Image Placeholder</Text>
                            </div>
                            <Text size="sm">Card with image content</Text>
                        </CardContent>
                    </Card>
                </Grid>
            </ContentSection>

            {/* Dialog Demo */}
            <Section spacing="lg" variant="muted">
                <Container>
                    <H2 className="mb-8">Dialog</H2>

                    <Dialog>
                        <DialogTrigger asChild>
                            <Button>Open Dialog</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Dialog Title</DialogTitle>
                                <DialogDescription>
                                    This is a dialog description. Dialogs are used for important messages or actions.
                                </DialogDescription>
                            </DialogHeader>

                            <VStack spacing="md" className="py-4">
                                <Text>Dialog content goes here. You can add forms, confirmations, or any other content.</Text>
                            </VStack>

                            <HStack spacing="sm" className="justify-end">
                                <DialogTrigger asChild>
                                    <Button variant="outline">Cancel</Button>
                                </DialogTrigger>
                                <Button>Confirm</Button>
                            </HStack>
                        </DialogContent>
                    </Dialog>
                </Container>
            </Section>

            {/* Layout Demo */}
            <ContentSection>
                <H2 className="mb-8">Layout Components</H2>

                <VStack spacing="lg">
                    <div>
                        <H3 className="mb-4">Grid Layout</H3>
                        <Grid cols={4} gap="sm">
                            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                                <div key={i} className="bg-muted p-4 rounded-lg text-center">
                                    <Text>Item {i}</Text>
                                </div>
                            ))}
                        </Grid>
                    </div>

                    <div>
                        <H3 className="mb-4">Vertical Stack (VStack)</H3>
                        <VStack spacing="sm" className="bg-muted p-6 rounded-lg">
                            <Text>Item 1</Text>
                            <Text>Item 2</Text>
                            <Text>Item 3</Text>
                        </VStack>
                    </div>

                    <div>
                        <H3 className="mb-4">Horizontal Stack (HStack)</H3>
                        <HStack spacing="sm" className="bg-muted p-6 rounded-lg">
                            <Button variant="outline">Action 1</Button>
                            <Button variant="outline">Action 2</Button>
                            <Button variant="outline">Action 3</Button>
                        </HStack>
                    </div>
                </VStack>
            </ContentSection>

            {/* Color Demo */}
            <Section spacing="lg" variant="muted">
                <Container>
                    <H2 className="mb-8">Colors</H2>

                    <Grid cols={3} gap="md">
                        <Card>
                            <CardContent className="pt-6">
                                <div className="bg-primary text-primary-foreground p-4 rounded-md mb-2">
                                    Primary
                                </div>
                                <Text size="sm" variant="muted">bg-primary text-primary-foreground</Text>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="pt-6">
                                <div className="bg-secondary text-secondary-foreground p-4 rounded-md mb-2">
                                    Secondary
                                </div>
                                <Text size="sm" variant="muted">bg-secondary text-secondary-foreground</Text>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="pt-6">
                                <div className="bg-muted text-muted-foreground p-4 rounded-md mb-2">
                                    Muted
                                </div>
                                <Text size="sm" variant="muted">bg-muted text-muted-foreground</Text>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="pt-6">
                                <div className="bg-accent text-accent-foreground p-4 rounded-md mb-2">
                                    Accent
                                </div>
                                <Text size="sm" variant="muted">bg-accent text-accent-foreground</Text>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="pt-6">
                                <div className="bg-destructive text-destructive-foreground p-4 rounded-md mb-2">
                                    Destructive
                                </div>
                                <Text size="sm" variant="muted">bg-destructive text-destructive-foreground</Text>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="pt-6">
                                <div className="bg-card text-card-foreground border p-4 rounded-md mb-2">
                                    Card
                                </div>
                                <Text size="sm" variant="muted">bg-card text-card-foreground</Text>
                            </CardContent>
                        </Card>
                    </Grid>
                </Container>
            </Section>
        </div>
    );
}
