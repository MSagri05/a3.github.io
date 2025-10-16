// Load data from datasets/videogames_wide.csv using d3.csv and then make visualizations
async function fetchData() {
  const data = await d3.csv("./dataset/videogames_long.csv");
  return data;
}

fetchData().then(async (data) => {

  // Visualization 1: Global Sales by Genre and Platform

  const vlSpec = vl
  .markBar()
  .data(data)
  .encode(
    vl.x()
      .fieldN("genre")
      .title("Genre")
      .sort({ op: "sum", field: "global_sales", order: "descending" }), //descending order so it is easier to read the chart
    vl.y().fieldQ("global_sales").aggregate("sum").title("Total Global Sales (millions)"),
    vl.color().fieldN("platform").title("Platform")
  )
  .width(500)
  .height(300)
  .toSpec();


    // Visualization 2: Sales Over Time by Platform and Genre
  const vlSpec2 = vl
    .markCircle()
    .data(data)
    .encode(
      vl.x().fieldO("year").title("Year").sort("descending"),
      vl.y().fieldN("genre").title("Genre"),
      vl.size().fieldQ("global_sales").aggregate("sum").title("Total Sales (millions)"),
      vl.color().fieldN("platform").title("Platform")
    )
    .width(500)
    .height(300)
    .toSpec();



    // Visualization 3: Regional Sales vs. Platform
    const vlSpec3 = vl
    .markBar()
    .data(data)
    .encode(
      vl.x()
        .fieldN("platform")
        .title("Platform")
        .sort({ op: "sum", field: "global_sales", order: "descending" }),  //descending order so it is easier to read the chart
      vl.y().fieldQ("global_sales").aggregate("sum").title("Total Sales (millions)"),
      vl.color().fieldN("sales_region").title("Region")
    )
    .width(500)
    .height(300)
    .toSpec();
  


    // Visualization 4: Top Platforms of All Time
    const vlSpec4 = vl
    .markCircle()
    .data(data)
    .encode(
      vl.x().fieldN("platform").title("Platform"),
    vl.y().fieldQ("global_sales").aggregate("sum").title("Total Global Sales (millions)"),
    vl.size().fieldQ("global_sales").aggregate("sum"),
    vl.color().fieldN("platform")
    )
    .width(500)
    .height(300)
    .toSpec();

  render("#view", vlSpec);
  render("#view2", vlSpec2);
  render("#view3", vlSpec3);
  render("#view4", vlSpec4);

});

async function render(viewID, spec) {
  const result = await vegaEmbed(viewID, spec);
  result.view.run();
}
