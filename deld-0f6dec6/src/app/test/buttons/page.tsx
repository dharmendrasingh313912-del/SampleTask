import { Button } from "@/components/atoms/button/button";
import { ButtonGroup } from "@/components/atoms/button-group/button-group";

export default function ButtonPage() {
  return (
    <div className="container mx-auto flex gap-10 p-10">
      <div className="flex-1 space-y-10">
        <h1 className="text-3xl font-bold">Button Variants</h1>

        {/* Primary Variant */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Primary</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary" size="sm" className="w-40">
              Small
            </Button>
            <Button variant="primary" size="md" className="w-40">
              Medium
            </Button>
            <Button variant="primary" size="lg" className="w-40">
              Large
            </Button>
            <Button variant="primary" size="xl" className="w-40">
              Extra Large
            </Button>
            <Button variant="primary" size="xl" disabled className="w-40">
              Disabled
            </Button>
            <Button variant="primary" size="xl" loading className="w-40">
              Loading
            </Button>
          </div>
        </section>

        {/* Secondary Variant */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Secondary</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="secondary" size="sm" className="w-40">
              Small
            </Button>
            <Button variant="secondary" size="md" className="w-40">
              Medium
            </Button>
            <Button variant="secondary" size="lg" className="w-40">
              Large
            </Button>
            <Button variant="secondary" size="xl" className="w-40">
              Extra Large
            </Button>
            <Button variant="secondary" size="xl" disabled className="w-40">
              Disabled
            </Button>
            <Button variant="secondary" size="xl" loading className="w-40">
              Loading
            </Button>
          </div>
        </section>

        {/* Destructive Variant */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Destructive</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="destructive" size="sm" className="w-40">
              Small
            </Button>
            <Button variant="destructive" size="md" className="w-40">
              Medium
            </Button>
            <Button variant="destructive" size="lg" className="w-40">
              Large
            </Button>
            <Button variant="destructive" size="xl" className="w-40">
              Extra Large
            </Button>
            <Button variant="destructive" size="xl" disabled className="w-40">
              Disabled
            </Button>
            <Button variant="destructive" size="xl" loading className="w-40">
              Loading
            </Button>
          </div>
        </section>

        {/* Outline Variant */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Outline</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="outline" size="sm" className="w-40">
              Small
            </Button>
            <Button variant="outline" size="md" className="w-40">
              Medium
            </Button>
            <Button variant="outline" size="lg" className="w-40">
              Large
            </Button>
            <Button variant="outline" size="xl" className="w-40">
              Extra Large
            </Button>
            <Button variant="outline" size="xl" disabled className="w-40">
              Disabled
            </Button>
            <Button variant="outline" size="xl" loading className="w-40">
              Loading
            </Button>
          </div>
        </section>

        {/* Ghost Variant */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Ghost</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="ghost" size="sm" className="w-40">
              Small
            </Button>
            <Button variant="ghost" size="md" className="w-40">
              Medium
            </Button>
            <Button variant="ghost" size="lg" className="w-40">
              Large
            </Button>
            <Button variant="ghost" size="xl" className="w-40">
              Extra Large
            </Button>
            <Button variant="ghost" size="xl" disabled className="w-40">
              Disabled
            </Button>
            <Button variant="ghost" size="xl" loading className="w-40">
              Loading
            </Button>
          </div>
        </section>

        {/* Link Variant */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Link</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="link" size="sm" className="w-40">
              Small
            </Button>
            <Button variant="link" size="md" className="w-40">
              Medium
            </Button>
            <Button variant="link" size="lg" className="w-40">
              Large
            </Button>
            <Button variant="link" size="xl" className="w-40">
              Extra Large
            </Button>
            <Button variant="link" size="xl" disabled className="w-40">
              Disabled
            </Button>
            <Button variant="link" size="xl" loading className="w-40">
              Loading
            </Button>
          </div>
        </section>

        {/* Icon Sizes */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Icon Buttons</h2>
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="primary" size="icon-sm">
              ⭐
            </Button>
            <Button variant="primary" size="icon-md">
              ⭐
            </Button>
            <Button variant="primary" size="icon-lg">
              ⭐
            </Button>
            <Button variant="primary" size="icon-sm" loading>
              ⭐
            </Button>
            <Button variant="primary" size="icon-md" loading>
              ⭐
            </Button>
            <Button variant="primary" size="icon-lg" loading>
              ⭐
            </Button>
          </div>
        </section>

        {/* Button as Link (asChild) */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Button as Link (asChild)</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary" size="md" asChild className="w-40">
              <a href="#primary">Primary Link</a>
            </Button>
            <Button variant="secondary" size="md" asChild className="w-40">
              <a href="#secondary">Secondary Link</a>
            </Button>
            <Button variant="outline" size="md" asChild className="w-40">
              <a href="#outline">Outline Link</a>
            </Button>
            <Button variant="primary" size="md" asChild loading className="w-40">
              <a href="#loading">Loading Link</a>
            </Button>
            <Button variant="destructive" size="md" asChild loading className="w-40">
              <a href="#destructive-loading">Destructive Loading</a>
            </Button>
          </div>
        </section>

        {/* Button Groups */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Button Groups</h2>

          {/* Horizontal Orientation */}
          <div className="mb-6">
            <h3 className="mb-3 text-lg font-medium">Horizontal (Default)</h3>
            <div className="space-y-4">
              <div>
                <p className="mb-2 text-sm font-medium">Primary</p>
                <ButtonGroup>
                  <Button variant="primary" size="sm">
                    $
                  </Button>
                  <Button variant="primary" size="sm">
                    $$
                  </Button>
                  <Button variant="primary" size="sm">
                    $$$
                  </Button>
                  <Button variant="primary" size="sm">
                    $$$$
                  </Button>
                </ButtonGroup>
              </div>

              <div>
                <p className="mb-2 text-sm font-medium">Secondary</p>
                <ButtonGroup>
                  <Button variant="secondary" size="md">
                    Left
                  </Button>
                  <Button variant="secondary" size="md">
                    Center
                  </Button>
                  <Button variant="secondary" size="md">
                    Right
                  </Button>
                </ButtonGroup>
              </div>

              <div>
                <p className="mb-2 text-sm font-medium">Outline</p>
                <ButtonGroup>
                  <Button variant="outline" size="lg">
                    Option 1
                  </Button>
                  <Button variant="outline" size="lg">
                    Option 2
                  </Button>
                  <Button variant="outline" size="lg">
                    Option 3
                  </Button>
                </ButtonGroup>
              </div>

              <div>
                <p className="mb-2 text-sm font-medium">Ghost</p>
                <ButtonGroup>
                  <Button variant="ghost" size="md">
                    Day
                  </Button>
                  <Button variant="ghost" size="md">
                    Week
                  </Button>
                  <Button variant="ghost" size="md">
                    Month
                  </Button>
                  <Button variant="ghost" size="md">
                    Year
                  </Button>
                </ButtonGroup>
              </div>

              <div>
                <p className="mb-2 text-sm font-medium">Mixed Sizes</p>
                <ButtonGroup>
                  <Button variant="primary" size="xl">
                    Large
                  </Button>
                  <Button variant="primary" size="xl">
                    Buttons
                  </Button>
                  <Button variant="primary" size="xl">
                    Group
                  </Button>
                </ButtonGroup>
              </div>
            </div>
          </div>

          {/* Vertical Orientation */}
          <div>
            <h3 className="mb-3 text-lg font-medium">Vertical</h3>
            <div className="flex flex-wrap gap-8">
              <div>
                <p className="mb-2 text-sm font-medium">Primary</p>
                <ButtonGroup orientation="vertical">
                  <Button variant="primary" size="sm">
                    Top
                  </Button>
                  <Button variant="primary" size="sm">
                    Middle
                  </Button>
                  <Button variant="primary" size="sm">
                    Bottom
                  </Button>
                </ButtonGroup>
              </div>

              <div>
                <p className="mb-2 text-sm font-medium">Secondary</p>
                <ButtonGroup orientation="vertical">
                  <Button variant="secondary" size="md">
                    First
                  </Button>
                  <Button variant="secondary" size="md">
                    Second
                  </Button>
                  <Button variant="secondary" size="md">
                    Third
                  </Button>
                </ButtonGroup>
              </div>

              <div>
                <p className="mb-2 text-sm font-medium">Outline</p>
                <ButtonGroup orientation="vertical">
                  <Button variant="outline" size="md">
                    Option A
                  </Button>
                  <Button variant="outline" size="md">
                    Option B
                  </Button>
                  <Button variant="outline" size="md">
                    Option C
                  </Button>
                  <Button variant="outline" size="md">
                    Option D
                  </Button>
                </ButtonGroup>
              </div>

              <div>
                <p className="mb-2 text-sm font-medium">Ghost</p>
                <ButtonGroup orientation="vertical">
                  <Button variant="ghost" size="lg">
                    Item 1
                  </Button>
                  <Button variant="ghost" size="lg">
                    Item 2
                  </Button>
                  <Button variant="ghost" size="lg">
                    Item 3
                  </Button>
                </ButtonGroup>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Loading State Shelf */}
      <aside className="bg-muted/50 w-64 space-y-6 rounded-lg border p-6">
        <h2 className="text-xl font-semibold">Loading States</h2>

        <div className="space-y-4">
          <div>
            <p className="mb-2 text-sm font-medium">Small</p>
            <Button variant="primary" size="sm" loading className="w-full">
              Loading
            </Button>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium">Medium</p>
            <Button variant="primary" size="md" loading className="w-full">
              Loading
            </Button>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium">Large</p>
            <Button variant="primary" size="lg" loading className="w-full">
              Loading
            </Button>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium">Extra Large</p>
            <Button variant="primary" size="xl" loading className="w-full">
              Loading
            </Button>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium">Icon Small</p>
            <Button variant="primary" size="icon-sm" loading>
              ⭐
            </Button>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium">Icon Medium</p>
            <Button variant="primary" size="icon-md" loading>
              ⭐
            </Button>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium">Icon Large</p>
            <Button variant="primary" size="icon-lg" loading>
              ⭐
            </Button>
          </div>
        </div>
      </aside>
    </div>
  );
}
