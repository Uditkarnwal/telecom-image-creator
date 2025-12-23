const PlaceholderSections = () => {
  const sections = [
    { id: "section-1", title: "Section 1", description: "Add your content here" },
    { id: "section-2", title: "Section 2", description: "Add your content here" },
    { id: "section-3", title: "Section 3", description: "Add your content here" },
    { id: "section-4", title: "Section 4", description: "Add your content here" },
    { id: "section-5", title: "Section 5", description: "Add your content here" },
    { id: "section-6", title: "Section 6", description: "Add your content here" },
    { id: "section-7", title: "Section 7", description: "Add your content here" },
    { id: "section-8", title: "Section 8", description: "Add your content here" },
    { id: "section-9", title: "Section 9", description: "Add your content here" },
    { id: "section-10", title: "Section 10", description: "Add your content here" },
  ];

  return (
    <>
      {sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          className={`py-20 ${index % 2 === 0 ? "bg-background" : "bg-muted/30"}`}
        >
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {section.title}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                {section.description}
              </p>
              <div className="border-2 border-dashed border-border rounded-xl p-12 bg-card/50">
                <p className="text-muted-foreground">
                  Content placeholder - Replace with your custom content
                </p>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
};

export default PlaceholderSections;
