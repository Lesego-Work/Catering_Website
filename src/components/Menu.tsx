import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Menu = () => {
  const menuItems = {
    starters: {
      title: "Starters",
      price: "R100",
      description: "Appetizing beginnings to your meal"
    },
    mainMeal: {
      title: "Main Meal",
      price: "R200", 
      description: "Hearty and satisfying main courses"
    },
    dessert: {
      title: "Dessert",
      price: "R50",
      description: "Sweet endings to complete your dining experience"
    }
  };

  const inclusions = [
    { item: "2 Starches", description: "Rice, Pap, Dumpling, Couscous" },
    { item: "2 Proteins", description: "Fish, Stew, Chicken, Umleqwa, Amanqina" },
    { item: "1 Vegetable", description: "Fresh seasonal vegetables" },
    { item: "2 Salads", description: "Fresh mixed salads" }
  ];

  return (
    <section id="menu" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Event Menu
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-2">
            Per Person Pricing for Your Special Events
          </p>
          <Badge variant="secondary" className="text-sm font-medium">
            We Only Offer White Meat
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {Object.entries(menuItems).map(([key, item]) => (
            <Card key={key} className="group hover:shadow-elegant transition-all duration-300 bg-gradient-warm border-border/50">
              <CardHeader className="text-center pb-4">
                <CardTitle className="font-heading text-2xl text-primary mb-2">
                  {item.title}
                </CardTitle>
                <div className="text-3xl font-bold text-luxury">
                  {item.price}
                </div>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </CardHeader>
            </Card>
          ))}
        </div>

        <Card className="bg-card/80 backdrop-blur-sm border-border/50 shadow-elegant">
          <CardHeader>
            <CardTitle className="font-heading text-2xl text-center text-primary">
              Each Option Contains
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {inclusions.map((inclusion, index) => (
              <div key={index} className="flex flex-col space-y-2">
                <div className="font-semibold text-luxury text-lg">
                  {inclusion.item}
                </div>
                <div className="text-muted-foreground">
                  {inclusion.description}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="text-center mt-8">
          <p className="text-warm-foreground bg-warm/20 inline-block px-6 py-3 rounded-lg font-medium">
            We can cook any other meat at no extra cost if provided
          </p>
        </div>
      </div>
    </section>
  );
};

export default Menu;