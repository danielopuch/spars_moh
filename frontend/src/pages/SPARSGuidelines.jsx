import React from 'react'
import {
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Alert
} from '@mui/material'
import {
  Info,
  Assignment,
  LocalHospital,
  Inventory,
  Storage,
  Assessment,
  ExpandMore,
  CheckCircle,
  Schedule,
  Group,
  LocationOn,
  Description
} from '@mui/icons-material'

const SPARSGuidelines = () => {
  const guidelines = [
    {
      title: "Purpose and Scope",
      icon: <Info color="primary" />,
      content: [
        "The SPARS Data Collection Tool is designed to assess the quality of medicines management in health facilities across Uganda",
        "It evaluates five critical areas: Dispensing Quality, Prescribing Quality, Stock Management, Storage Management, and Ordering/Reporting",
        "The tool supports the Uganda Ministry of Health's efforts to improve pharmaceutical services and ensure quality healthcare delivery",
        "Assessments are conducted by trained supervisors during routine facility visits"
      ]
    },
    {
      title: "Preparation Before Assessment",
      icon: <Schedule color="secondary" />,
      content: [
        "Review the facility's previous assessment reports and identify areas for follow-up",
        "Ensure you have all necessary assessment tools: clipboard, pen, camera (optional), and reference materials",
        "Confirm the assessment schedule with facility management and ensure key personnel are available",
        "Review the current stock status reports and HMIS data before the visit",
        "Prepare the facility information form with current data from DHIS2"
      ]
    },
    {
      title: "Facility Information Collection",
      icon: <LocationOn color="success" />,
      content: [
        "Collect accurate facility location data (Region, District, Health Sub-District)",
        "Verify the facility's level of care and ownership status",
        "Record contact information for the person-in-charge",
        "Document the supervision visit details (visit number, dates)",
        "Record information about all persons supervised during the visit",
        "Note details of supervising personnel and their titles"
      ]
    },
    {
      title: "Assessment Methodology",
      icon: <Assignment color="warning" />,
      content: [
        "Use direct observation, document review, and interviews with staff",
        "Score each indicator as either Compliant (1) or Not Compliant (0)",
        "Record detailed observations for each indicator assessed",
        "Provide constructive comments and recommendations for improvement",
        "Take photographs of critical findings (with permission)",
        "Cross-verify information from multiple sources when possible"
      ]
    }
  ]

  const assessmentAreas = [
    {
      title: "Dispensing Quality (8 Indicators)",
      icon: <LocalHospital />,
      indicators: [
        "Dispensing Time: Observe if medicines are dispensed within 5 minutes",
        "Packaging Material: Check availability of appropriate packaging materials",
        "Dispensing Equipment: Verify availability of weighing scales, mortars, pestles",
        "Reference Materials: Check for availability of drug formularies and guidelines",
        "Services at Dispensing Area: Assess cleanliness and organization",
        "Patient Care: Observe interaction between dispenser and patient",
        "Labelling: Verify proper labelling of dispensed medicines",
        "Dispensing Log: Check completeness and accuracy of dispensing records"
      ]
    },
    {
      title: "Prescribing Quality (4 Indicators)",
      icon: <Assignment />,
      indicators: [
        "Rational Prescribing: Review prescription patterns for appropriateness",
        "Diarrhoea Treatment Guidelines: Check adherence to IMCI guidelines",
        "Cough/Cold Treatment Guidelines: Verify proper antibiotic use",
        "Malaria Management Guidelines: Assess ACT prescription practices"
      ]
    },
    {
      title: "Stock Management (5 Indicators)",
      icon: <Inventory />,
      indicators: [
        "Stock Cards Available: Check if all medicines have stock cards",
        "Stock Cards Correctly Filled: Verify completeness of stock card data",
        "Physical Count Agreement: Compare physical count with stock card balance",
        "Stock Book Usage: Assess usage of facility stock books",
        "AMC Calculation Accuracy: Verify average monthly consumption calculations"
      ]
    },
    {
      title: "Storage Management (6 Indicators)",
      icon: <Storage />,
      indicators: [
        "Cleanliness: Assess overall cleanliness of storage areas",
        "Hygiene Facilities: Check availability of hand washing facilities",
        "Storage System: Evaluate organization and accessibility of medicines",
        "Storage Conditions: Monitor temperature and humidity control",
        "Storage Practices: Review FIFO (First In, First Out) implementation",
        "One Facility-One Store Principle: Verify single storage location"
      ]
    },
    {
      title: "Ordering, Reporting & Traceability (7 Indicators)",
      icon: <Assessment />,
      indicators: [
        "Order Timeliness: Check if orders are placed on time",
        "HMIS 105 Report Quality: Assess completeness of monthly reports",
        "Document Filing: Review organization of facility documents",
        "Requisition System: Evaluate requisition form usage",
        "Supplier Traceability: Verify supplier documentation",
        "Store to Dispensing Traceability: Check medicine tracking from store to patient",
        "Patient Dispensing Traceability: Review patient dispensing records"
      ]
    }
  ]

  const scoringGuidelines = [
    {
      score: "1 (Compliant)",
      description: "The indicator meets the required standard completely",
      example: "Stock cards are available for all medicines and are correctly filled"
    },
    {
      score: "0 (Not Compliant)",
      description: "The indicator does not meet the required standard",
      example: "Stock cards are missing or incomplete for some medicines"
    }
  ]

  const bestPractices = [
    "Always maintain professional conduct during assessments",
    "Be objective and fair in your scoring and observations",
    "Provide constructive feedback that helps facilities improve",
    "Document both strengths and areas needing improvement",
    "Follow up on previous assessment recommendations",
    "Share best practices observed in other facilities",
    "Ensure confidentiality of assessment findings",
    "Complete assessments within the scheduled time frame"
  ]

  return (
    <Box>
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
          <Description sx={{ mr: 2, fontSize: 40 }} />
          SPARS Data Collection Tool Guidelines
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
          Supervision Performance Assessment & Recognition Strategy
        </Typography>

        <Alert severity="info" sx={{ mb: 3 }}>
          <Typography variant="body2">
            <strong>Important:</strong> These guidelines are designed to ensure consistent and comprehensive assessments
            across all health facilities. Please read them carefully before conducting any SPARS assessments.
          </Typography>
        </Alert>
      </Paper>

      {/* Main Guidelines */}
      <Grid container spacing={3}>
        {guidelines.map((section, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Card elevation={2}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                  {section.icon}
                  <Box sx={{ ml: 1 }}>{section.title}</Box>
                </Typography>
                <List dense>
                  {section.content.map((item, itemIndex) => (
                    <ListItem key={itemIndex}>
                      <ListItemIcon>
                        <CheckCircle color="success" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary={item} />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Assessment Areas */}
      <Paper elevation={2} sx={{ p: 3, mt: 4, mb: 3 }}>
        <Typography variant="h5" sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
          <Assessment sx={{ mr: 2 }} />
          Detailed Assessment Areas
        </Typography>

        {assessmentAreas.map((area, index) => (
          <Accordion key={index} sx={{ mb: 2 }}>
            <AccordionSummary expandIcon={<ExpandMore />}>
              <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center' }}>
                {area.icon}
                <Box sx={{ ml: 1 }}>
                  {area.title}
                  <Chip
                    label={`${area.indicators.length} indicators`}
                    size="small"
                    color="primary"
                    sx={{ ml: 2 }}
                  />
                </Box>
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <List dense>
                {area.indicators.map((indicator, indIndex) => (
                  <ListItem key={indIndex}>
                    <ListItemIcon>
                      <Typography variant="body2" color="primary" sx={{ fontWeight: 'bold' }}>
                        {indIndex + 1}.
                      </Typography>
                    </ListItemIcon>
                    <ListItemText primary={indicator} />
                  </ListItem>
                ))}
              </List>
            </AccordionDetails>
          </Accordion>
        ))}
      </Paper>

      {/* Scoring Guidelines */}
      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
          <CheckCircle sx={{ mr: 2 }} />
          Scoring Guidelines
        </Typography>

        <Grid container spacing={2}>
          {scoringGuidelines.map((guideline, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Card sx={{
                border: '2px solid',
                borderColor: guideline.score === '1 (Compliant)' ? 'success.main' : 'error.main',
                bgcolor: guideline.score === '1 (Compliant)' ? 'success.light' : 'error.light'
              }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    Score: {guideline.score}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    {guideline.description}
                  </Typography>
                  <Typography variant="body2" sx={{ fontStyle: 'italic', color: 'text.secondary' }}>
                    Example: {guideline.example}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Best Practices */}
      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
          <Group sx={{ mr: 2 }} />
          Best Practices for Assessors
        </Typography>

        <Grid container spacing={2}>
          {bestPractices.map((practice, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="body2" sx={{ display: 'flex', alignItems: 'flex-start' }}>
                    <CheckCircle color="success" sx={{ mr: 1, mt: 0.5, fontSize: 16 }} />
                    {practice}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Contact Information */}
      <Paper elevation={2} sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>
          Need Help?
        </Typography>
        <Typography variant="body2" color="text.secondary">
          For questions about the SPARS Data Collection Tool or assessment procedures, please contact:
        </Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>
          <strong>Uganda Ministry of Health</strong><br />
          Directorate of Pharmaceutical Services<br />
          Email: pharmaceuticals@moh.go.ug<br />
          Phone: +256 414 320 714
        </Typography>
      </Paper>
    </Box>
  )
}

export default SPARSGuidelines
