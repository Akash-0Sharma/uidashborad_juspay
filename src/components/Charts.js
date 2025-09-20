import React, { useMemo, memo } from "react"
import { Typography, Box, Grid } from "@mui/material"
import { LineChart } from "@mui/x-charts/LineChart"
import { PieChart } from "@mui/x-charts/PieChart"
import ChartCard from "./charts/ChartCard"
import ChartTitle from "./charts/ChartTitle"
import LegendItem from "./charts/LegendItem"
import { useChartStyles } from "../hooks/useChartStyles"
import {
  REVENUE_DATA,
  LOCATION_DATA,
  PRODUCTS_DATA,
  SALES_DATA,
  MAP_MARKERS,
} from "../constants/chartData"
import worldmap from "../assets/world.svg"

const RevenueChart = memo(() => {
  const styles = useChartStyles()

  const chartSeries = useMemo(
    () => [
      {
        data: REVENUE_DATA.currentWeek,
        color: "#000000",
        curve: "natural",
        connectNulls: true,
      },
      {
        data: REVENUE_DATA.previousWeek,
        color: "#a7c7e7",
        curve: "natural",
        connectNulls: true,
      },
    ],
    []
  )

  const chartConfig = useMemo(
    () => ({
      xAxis: [
        {
          data: REVENUE_DATA.xLabels,
          scaleType: "band",
          tickLabelStyle: { fontSize: 12, fill: styles.gridColor },
          axisLine: false,
          tickLine: false,
        },
      ],
      yAxis: [
        {
          tickLabelStyle: { fontSize: 12, fill: styles.gridColor },
          axisLine: false,
          tickLine: false,
          tickFormatter: (value) => `${value}M`,
        },
      ],
      height: 220,
      margin: { left: 40, right: 20, top: 20, bottom: 40 },
      grid: { horizontal: true, vertical: false },
    }),
    [styles.gridColor]
  )

  return (
    <ChartCard>
      <ChartTitle title="Revenue">
        <Box sx={{ display: "flex", gap: 3, fontSize: "0.75rem" }}>
          <LegendItem color="#000000" label="Current Week" value="$58,211" />
          <LegendItem color="#a7c7e7" label="Previous Week" value="$68,768" />
        </Box>
      </ChartTitle>
      <Box sx={{ height: 220, width: "100%" }}>
        <LineChart series={chartSeries} {...chartConfig} />
      </Box>
    </ChartCard>
  )
})

const LocationChart = memo(() => {
  const styles = useChartStyles()

  const locationPercentages = useMemo(
    () =>
      LOCATION_DATA.map((location) => ({
        ...location,
        percent: (parseInt(location.value) / 72) * 100,
      })),
    []
  )

  return (
    <ChartCard sx={{ borderRadius: 3 }}>
      <Typography
        sx={{
          mb: 2,
          fontWeight: 600,
          fontSize: "1rem",
          color: styles.textColor,
        }}
      >
        Revenue by Location
      </Typography>

      {/* Mini world map */}
      <Box sx={{ position: "relative", height: 150, mb: 2 }}>
        <img
          src={worldmap}
          alt="World Map"
          width="100%"
          height="100%"
          style={{ objectFit: "cover" }}
        />

        {MAP_MARKERS.map((marker, index) => (
          <Box
            key={index}
            sx={{
              position: "absolute",
              top: marker.top,
              left: marker.left,
              width: 8,
              height: 8,
              bgcolor: "#111827",
              border: "1px solid #fff",
              borderRadius: "50%",
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </Box>

      {/* Location list */}
      {locationPercentages.map((location, index) => (
        <Box key={index} sx={{ mb: 1.5 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 0.5,
            }}
          >
            <Typography
              sx={{
                fontSize: "0.8rem",
                color: styles.textColor,
              }}
            >
              {location.name}
            </Typography>
            <Typography
              sx={{
                fontSize: "0.8rem",
                fontWeight: 600,
                color: styles.textColor,
              }}
            >
              {location.value}
            </Typography>
          </Box>
          <Box
            sx={{
              width: "100%",
              height: 4,
              backgroundColor: "#E5E7EB",
              borderRadius: 2,
            }}
          >
            <Box
              sx={{
                width: `${location.percent}%`,
                height: "100%",
                backgroundColor: "#A8C5DA",
                borderRadius: 2,
              }}
            />
          </Box>
        </Box>
      ))}
    </ChartCard>
  )
})

const TopProducts = memo(() => {
  const styles = useChartStyles()

  const tableHeaders = useMemo(
    () => [
      { label: "Name", flex: 3, align: "left" },
      { label: "Price", flex: 1, align: "center" },
      { label: "Quantity", flex: 1, align: "center" },
      { label: "Amount", flex: 1, align: "right" },
    ],
    []
  )

  return (
    <ChartCard sx={{ backgroundColor: styles.backgroundColor }}>
      <Typography
        variant="body1"
        sx={{
          mb: 3,
          fontWeight: 600,
          fontSize: "1rem",
          color: styles.textColor,
        }}
      >
        Top Selling Products
      </Typography>
      <Box sx={{ height: "calc(100% - 50px)" }}>
        {/* Header Row */}
        <Box
          sx={{
            display: "flex",
            pb: 2,
            borderBottom: "1px solid #e5e7eb",
            mb: 2,
          }}
        >
          {tableHeaders.map((header, index) => (
            <Typography
              key={index}
              variant="body2"
              sx={{
                flex: header.flex,
                fontSize: "0.75rem",
                color: "#9ca3af",
                fontWeight: 500,
                textAlign: header.align,
              }}
            >
              {header.label}
            </Typography>
          ))}
        </Box>

        {/* Data Rows */}
        {PRODUCTS_DATA.map((product, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              py: 1.5,
              alignItems: "center",
              cursor: "pointer",
              borderRadius: 1,
              transition: "all 0.2s ease",
              "&:hover": {
                backgroundColor: "rgba(59, 130, 246, 0.05)",
                transform: "translateX(4px)",
              },
            }}
          >
            <Typography
              variant="body2"
              sx={{
                flex: 3,
                fontSize: "0.85rem",
                color: styles.textColor,
                fontWeight: 400,
              }}
            >
              {product.name}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                flex: 1,
                fontSize: "0.85rem",
                color: styles.textColor,
                textAlign: "center",
              }}
            >
              {product.price}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                flex: 1,
                fontSize: "0.85rem",
                color: styles.textColor,
                textAlign: "center",
              }}
            >
              {product.sold}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                flex: 1,
                fontSize: "0.85rem",
                color: styles.textColor,
                fontWeight: 500,
                textAlign: "right",
              }}
            >
              {product.revenue}
            </Typography>
          </Box>
        ))}
      </Box>
    </ChartCard>
  )
})

const TotalSalesChart = memo(() => {
  const styles = useChartStyles()

  const pieChartConfig = useMemo(
    () => ({
      series: [
        {
          data: SALES_DATA,
          innerRadius: 35,
          outerRadius: 60,
          paddingAngle: 3,
        },
      ],
      slotProps: {
        legend: { hidden: true },
      },
      width: 220,
      height: 130,
    }),
    []
  )

  return (
    <ChartCard sx={{ backgroundColor: styles.backgroundColor }}>
      <Typography
        variant="body1"
        sx={{
          mb: 3,
          fontWeight: 600,
          fontSize: "1rem",
          color: styles.textColor,
        }}
      >
        Total Sales
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          height: "calc(100% - 40px)",
        }}
      >
        <Box sx={{ width: 140, height: 120, position: "relative", mb: 2 }}>
          <PieChart {...pieChartConfig} />
        </Box>
        <Box sx={{ width: "100%" }}>
          {SALES_DATA.map((item, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 1.5,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: item.color,
                  }}
                />
                <Typography
                  variant="body2"
                  sx={{
                    fontSize: "0.8rem",
                    color: styles.textColor,
                  }}
                >
                  {item.label}
                </Typography>
              </Box>
              <Typography
                variant="body2"
                fontWeight={600}
                sx={{
                  fontSize: "0.8rem",
                  color: styles.textColor,
                }}
              >
                {item.salesValue}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </ChartCard>
  )
})

const Charts = memo(() => {
  return (
    <>
      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={12} md={8.4}>
          <RevenueChart />
        </Grid>
        <Grid item xs={12} md={3.6}>
          <LocationChart />
        </Grid>
      </Grid>

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={12} md={8.4}>
          <TopProducts />
        </Grid>
        <Grid item xs={12} md={3.6}>
          <TotalSalesChart />
        </Grid>
      </Grid>
    </>
  )
})
export default Charts
