import React, { useState, useEffect } from 'react'
import {
  Paper,
  Typography,
  Box,
  TextField,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Stepper,
  Step,
  StepLabel,
  Chip,
  Card,
  CardContent,
  Divider,
  Alert,
  CircularProgress
} from '@mui/material'
import {
  Assignment,
  LocalHospital,
  Inventory,
  Storage,
  Assessment,
  Save,
  Print
} from '@mui/icons-material'
import { useAuth } from '../../context/AuthContext'
import axios from 'axios'

const SPARSDataCollectionForm = () => {
  const { user } = useAuth()
  const [activeStep, setActiveStep] = useState(0)
  const [facilityData, setFacilityData] = useState(null)
  const [loadingFacility, setLoadingFacility] = useState(true)
  const [facilityError, setFacilityError] = useState(null)
  
  const [formData, setFormData] = useState({
    // Basic Information
    dhis2Region: '',
    district: '',
    healthSubDistrict: '',
    healthFacility: '',
    levelOfCare: '',
    ownership: '',
    inChargeName: '',
    inChargePhone: '',
    supervisionVisitNo: '',
    dateOfVisit: '',
    dateOfNextVisit: '',
    responsibleMMS: '',
    accreditation: '',
    comments: '',
    
    // Personnel Data
    personsSupervised: [
      { name: '', gender: '', profession: '', phone: '' },
      { name: '', gender: '', profession: '', phone: '' },
      { name: '', gender: '', profession: '', phone: '' },
      { name: '', gender: '', profession: '', phone: '' }
    ],
    supervisors: [
      { name: '', phone: '', title: '' },
      { name: '', phone: '', title: '' },
      { name: '', phone: '', title: '' }
    ],

    // Detailed Assessments
    dispensingQuality: {
      dispensingTime: { score: 0, comments: '', observations: '' },
      packagingMaterial: { score: 0, comments: '', observations: '' },
      dispensingEquipment: { score: 0, comments: '', observations: '' },
      referenceMaterials: { score: 0, comments: '', observations: '' },
      servicesAtDispensingArea: { score: 0, comments: '', observations: '' },
      patientCare: { score: 0, comments: '', observations: '' },
      labelling: { score: 0, comments: '', observations: '' },
      dispensingLog: { score: 0, comments: '', observations: '' }
    },

    prescribingQuality: {
      rationalPrescribing: { score: 0, comments: '', observations: '' },
      diarrhoeaTreatmentGuidelines: { score: 0, comments: '', observations: '' },
      coughColdTreatmentGuidelines: { score: 0, comments: '', observations: '' },
      malariaManagementGuidelines: { score: 0, comments: '', observations: '' }
    },

    stockManagement: {
      stockCardsAvailable: { score: 0, comments: '', observations: '' },
      stockCardsCorrectlyFilled: { score: 0, comments: '', observations: '' },
      physicalCountAgreement: { score: 0, comments: '', observations: '' },
      stockBookUsage: { score: 0, comments: '', observations: '' },
      amcCalculationAccuracy: { score: 0, comments: '', observations: '' }
    },

    storageManagement: {
      cleanliness: { score: 0, comments: '', observations: '' },
      hygieneFacilities: { score: 0, comments: '', observations: '' },
      storageSystem: { score: 0, comments: '', observations: '' },
      storageConditions: { score: 0, comments: '', observations: '' },
      storagePractices: { score: 0, comments: '', observations: '' },
      oneFacilityOneStorePrinciple: { score: 0, comments: '', observations: '' }
    },

    orderingReporting: {
      orderTimeliness: { score: 0, comments: '', observations: '' },
      hmis105ReportQuality: { score: 0, comments: '', observations: '' },
      documentFiling: { score: 0, comments: '', observations: '' },
      requisitionSystem: { score: 0, comments: '', observations: '' },
      supplierTraceability: { score: 0, comments: '', observations: '' },
      storeToDispensingTraceability: { score: 0, comments: '', observations: '' },
      patientDispensingTraceability: { score: 0, comments: '', observations: '' }
    },

    // Scores for each section (calculated automatically)
    scores: {
      dispensingQuality: 0,
      prescribingQuality: 0,
      stockManagement: 0,
      storageManagement: 0,
      orderingReporting: 0
    }
  })

  // Load facility data for facility users
  useEffect(() => {
    const loadFacilityData = async () => {
      try {
        if (user && user.role === 'facility_user') {
          const response = await axios.get('/api/users/profile')
          if (response.data.facility) {
            const facility = response.data.facility
            setFacilityData(facility)
            
            // Pre-populate form with facility data
            setFormData(prev => ({
              ...prev,
              dhis2Region: facility.Region || '',
              district: facility.District || '',
              healthSubDistrict: facility.HealthSubDistrict || '',
              healthFacility: facility.HealthFacilityName || '',
              levelOfCare: facility.LevelOfCare || '',
              ownership: facility.Ownership || '',
              inChargeName: facility.InChargeName || '',
              inChargePhone: facility.InChargeContactNo || '',
              responsibleMMS: facility.ResponsibleMMS || '',
              accreditation: [
                facility.AccreditedForARV === 'Yes' ? 'ARV' : '',
                facility.AccreditedForTB === 'Yes' ? 'TB' : '',
                facility.AccreditedForPMTCTEMTCT === 'Yes' ? 'PMTCT/EMTCT' : '',
                facility.AccreditedForLaboratory === 'Yes' ? 'Laboratory' : '',
                facility.AccreditedForGPP === 'Yes' ? 'GPP' : ''
              ].filter(acc => acc !== '').join(', ')
            }))
          }
        }
      } catch (error) {
        console.error('Failed to load facility data:', error)
        setFacilityError('Failed to load facility information')
      } finally {
        setLoadingFacility(false)
      }
    }

    loadFacilityData()
  }, [user])

  const steps = [
    'Basic Information',
    'Dispensing Quality',
    'Prescribing Quality', 
    'Stock Management',
    'Storage Management',
    'Ordering & Reporting'
  ]

  const levelOfCareOptions = [
    'HC II (Health Center II)',
    'HC III (Health Center III)',
    'HC IV (Health Center IV)',
    'General Hospital',
    'Regional Referral Hospital',
    'National Referral Hospital'
  ]

  const ownershipOptions = [
    'Govt',
    'PNFP', 
    'PFP'
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleAssessmentChange = (section, indicator, field, value) => {
    setFormData(prev => {
      const updated = {
        ...prev,
        [section]: {
          ...prev[section],
          [indicator]: {
            ...prev[section][indicator],
            [field]: value
          }
        }
      }

      // Recalculate section score
      const sectionData = updated[section]
      const totalScore = Object.values(sectionData).reduce((sum, item) => sum + (item.score || 0), 0)
      const maxScore = Object.keys(sectionData).length
      updated.scores = {
        ...updated.scores,
        [section]: Math.min(totalScore, maxScore) // Cap at maximum possible score
      }

      return updated
    })
  }

  // Helper function to determine if facility fields should be read-only
  const isFacilityFieldReadOnly = () => {
    return user?.role === 'facility_user' && facilityData
  }

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1)
  }

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1)
  }

  const calculateTotalScore = () => {
    const { scores } = formData
    return Object.values(scores).reduce((sum, score) => sum + score, 0)
  }

  const getMaxTotalScore = () => {
    return Object.keys(formData.dispensingQuality).length +
           Object.keys(formData.prescribingQuality).length +
           Object.keys(formData.stockManagement).length +
           Object.keys(formData.storageManagement).length +
           Object.keys(formData.orderingReporting).length
  }

  const renderBasicInformation = () => (
    <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
        <Assignment sx={{ mr: 1 }} />
        Facility Information
      </Typography>

      {/* Loading facility data */}
      {loadingFacility && user?.role === 'facility_user' && (
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <CircularProgress size={20} sx={{ mr: 2 }} />
          <Typography variant="body2">Loading facility information...</Typography>
        </Box>
      )}

      {/* Facility data pre-populated alert */}
      {!loadingFacility && facilityData && user?.role === 'facility_user' && (
        <Alert severity="info" sx={{ mb: 3 }}>
          <Typography variant="body2">
            <strong>Facility Information Pre-populated:</strong> The fields below have been automatically filled 
            with your assigned facility data. You can edit visit-specific information but facility details are read-only.
          </Typography>
        </Alert>
      )}

      {/* Facility data error */}
      {facilityError && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          <Typography variant="body2">
            <strong>Warning:</strong> {facilityError}. Please manually enter facility information.
          </Typography>
        </Alert>
      )}
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="DHIS2 Region"
            value={formData.dhis2Region}
            onChange={(e) => handleInputChange('dhis2Region', e.target.value)}
            InputProps={{
              readOnly: isFacilityFieldReadOnly()
            }}
            helperText={isFacilityFieldReadOnly() ? "Pre-filled from facility data" : ""}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="District"
            value={formData.district}
            onChange={(e) => handleInputChange('district', e.target.value)}
            InputProps={{
              readOnly: isFacilityFieldReadOnly()
            }}
            helperText={isFacilityFieldReadOnly() ? "Pre-filled from facility data" : ""}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Health Sub District"
            value={formData.healthSubDistrict}
            onChange={(e) => handleInputChange('healthSubDistrict', e.target.value)}
            InputProps={{
              readOnly: isFacilityFieldReadOnly()
            }}
            helperText={isFacilityFieldReadOnly() ? "Pre-filled from facility data" : ""}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Health Facility"
            value={formData.healthFacility}
            onChange={(e) => handleInputChange('healthFacility', e.target.value)}
            InputProps={{
              readOnly: isFacilityFieldReadOnly()
            }}
            helperText={isFacilityFieldReadOnly() ? "Pre-filled from facility data" : ""}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <FormControl fullWidth disabled={isFacilityFieldReadOnly()}>
            <InputLabel>Level of Care</InputLabel>
            <Select
              value={formData.levelOfCare}
              onChange={(e) => handleInputChange('levelOfCare', e.target.value)}
              label="Level of Care"
            >
              {levelOfCareOptions.map((option) => (
                <MenuItem key={option} value={option}>{option}</MenuItem>
              ))}
            </Select>
            {isFacilityFieldReadOnly() && (
              <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5 }}>
                Pre-filled from facility data
              </Typography>
            )}
          </FormControl>
        </Grid>
        <Grid item xs={12} md={6}>
          <FormControl fullWidth disabled={isFacilityFieldReadOnly()}>
            <InputLabel>Ownership</InputLabel>
            <Select
              value={formData.ownership}
              onChange={(e) => handleInputChange('ownership', e.target.value)}
              label="Ownership"
            >
              {ownershipOptions.map((option) => (
                <MenuItem key={option} value={option}>{option}</MenuItem>
              ))}
            </Select>
            {isFacilityFieldReadOnly() && (
              <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5 }}>
                Pre-filled from facility data
              </Typography>
            )}
          </FormControl>
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Name of In-charge"
            value={formData.inChargeName}
            onChange={(e) => handleInputChange('inChargeName', e.target.value)}
            InputProps={{
              readOnly: isFacilityFieldReadOnly()
            }}
            helperText={isFacilityFieldReadOnly() ? "Pre-filled from facility data" : ""}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="In-charge Phone Number"
            value={formData.inChargePhone}
            onChange={(e) => handleInputChange('inChargePhone', e.target.value)}
            InputProps={{
              readOnly: isFacilityFieldReadOnly()
            }}
            helperText={isFacilityFieldReadOnly() ? "Pre-filled from facility data" : ""}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="Supervision Visit No."
            value={formData.supervisionVisitNo}
            onChange={(e) => handleInputChange('supervisionVisitNo', e.target.value)}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="Date of Visit"
            type="date"
            InputLabelProps={{ shrink: true }}
            value={formData.dateOfVisit}
            onChange={(e) => handleInputChange('dateOfVisit', e.target.value)}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="Date of Next Visit"
            type="date"
            InputLabelProps={{ shrink: true }}
            value={formData.dateOfNextVisit}
            onChange={(e) => handleInputChange('dateOfNextVisit', e.target.value)}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Responsible MMS"
            value={formData.responsibleMMS}
            onChange={(e) => handleInputChange('responsibleMMS', e.target.value)}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Accreditation"
            value={formData.accreditation}
            onChange={(e) => handleInputChange('accreditation', e.target.value)}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Comments (e.g. Level of Care has changed from HC2 to HC3)"
            value={formData.comments}
            onChange={(e) => handleInputChange('comments', e.target.value)}
          />
        </Grid>
      </Grid>

      {/* Personnel Tables */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Persons Supervised
        </Typography>
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Gender (F/M)</TableCell>
                <TableCell>Profession</TableCell>
                <TableCell>Phone Number</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {formData.personsSupervised.map((person, index) => (
                <TableRow key={index}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      value={person.name}
                      onChange={(e) => {
                        const updated = [...formData.personsSupervised]
                        updated[index].name = e.target.value
                        handleInputChange('personsSupervised', updated)
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Select
                      size="small"
                      value={person.gender}
                      onChange={(e) => {
                        const updated = [...formData.personsSupervised]
                        updated[index].gender = e.target.value
                        handleInputChange('personsSupervised', updated)
                      }}
                    >
                      <MenuItem value="F">F</MenuItem>
                      <MenuItem value="M">M</MenuItem>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      value={person.profession}
                      onChange={(e) => {
                        const updated = [...formData.personsSupervised]
                        updated[index].profession = e.target.value
                        handleInputChange('personsSupervised', updated)
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      value={person.phone}
                      onChange={(e) => {
                        const updated = [...formData.personsSupervised]
                        updated[index].phone = e.target.value
                        handleInputChange('personsSupervised', updated)
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      <Box sx={{ mt: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Supervisor(s)
        </Typography>
        <TableContainer component={Paper} variant="outlined">
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Phone Number</TableCell>
                <TableCell>Title</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {formData.supervisors.map((supervisor, index) => (
                <TableRow key={index}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      value={supervisor.name}
                      onChange={(e) => {
                        const updated = [...formData.supervisors]
                        updated[index].name = e.target.value
                        handleInputChange('supervisors', updated)
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      value={supervisor.phone}
                      onChange={(e) => {
                        const updated = [...formData.supervisors]
                        updated[index].phone = e.target.value
                        handleInputChange('supervisors', updated)
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Select
                      size="small"
                      value={supervisor.title}
                      onChange={(e) => {
                        const updated = [...formData.supervisors]
                        updated[index].title = e.target.value
                        handleInputChange('supervisors', updated)
                      }}
                    >
                      <MenuItem value="District MMS">District MMS</MenuItem>
                      <MenuItem value="HSD MMS">HSD MMS</MenuItem>
                      <MenuItem value="MB MMS">MB MMS</MenuItem>
                      <MenuItem value="Other">Other</MenuItem>
                    </Select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Paper>
  )

  const renderAssessmentForm = (title, icon, sectionKey, indicators) => (
    <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
        {icon}
        <Box sx={{ ml: 1 }}>
          {title}
          <Chip 
            label={`Score: ${formData.scores[sectionKey]}/${indicators.length}`} 
            color={formData.scores[sectionKey] >= Math.ceil(indicators.length * 0.8) ? 'success' : 
                   formData.scores[sectionKey] >= Math.ceil(indicators.length * 0.6) ? 'warning' : 'error'}
            size="small"
            sx={{ ml: 2 }}
          />
        </Box>
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Rate each indicator on a scale of 0-1 (0 = Not compliant, 1 = Compliant) and provide detailed observations and comments.
      </Typography>

      {indicators.map((indicator, index) => {
        const indicatorKey = Object.keys(formData[sectionKey])[index]
        const indicatorData = formData[sectionKey][indicatorKey]

        return (
          <Card key={index} elevation={1} sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>
                {index + 1}. {indicator}
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12} md={2}>
                  <FormControl fullWidth>
                    <InputLabel>Score</InputLabel>
                    <Select
                      value={indicatorData.score}
                      onChange={(e) => handleAssessmentChange(sectionKey, indicatorKey, 'score', parseInt(e.target.value))}
                      label="Score"
                    >
                      <MenuItem value={0}>0 - Not Compliant</MenuItem>
                      <MenuItem value={1}>1 - Compliant</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} md={5}>
                  <TextField
                    fullWidth
                    multiline
                    rows={2}
                    label="Observations"
                    placeholder="Describe what you observed during the assessment..."
                    value={indicatorData.observations}
                    onChange={(e) => handleAssessmentChange(sectionKey, indicatorKey, 'observations', e.target.value)}
                  />
                </Grid>

                <Grid item xs={12} md={5}>
                  <TextField
                    fullWidth
                    multiline
                    rows={2}
                    label="Comments/Recommendations"
                    placeholder="Provide comments or recommendations for improvement..."
                    value={indicatorData.comments}
                    onChange={(e) => handleAssessmentChange(sectionKey, indicatorKey, 'comments', e.target.value)}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        )
      })}

      {/* Section Summary */}
      <Card sx={{ mt: 3, bgcolor: 'grey.50' }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>Section Summary</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="body2">
                <strong>Total Score:</strong> {formData.scores[sectionKey]}/{indicators.length}
              </Typography>
              <Typography variant="body2">
                <strong>Compliance Rate:</strong> {((formData.scores[sectionKey] / indicators.length) * 100).toFixed(1)}%
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2">
                <strong>Performance Level:</strong> {
                  formData.scores[sectionKey] >= Math.ceil(indicators.length * 0.8) ? 'Excellent' :
                  formData.scores[sectionKey] >= Math.ceil(indicators.length * 0.6) ? 'Good' :
                  formData.scores[sectionKey] >= Math.ceil(indicators.length * 0.4) ? 'Satisfactory' : 'Needs Improvement'
                }
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Paper>
  )

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return renderBasicInformation()
      case 1:
        return renderAssessmentForm(
          'Dispensing Quality Assessment',
          <LocalHospital sx={{ mr: 1 }} />,
          'dispensingQuality',
          [
            'Dispensing Time',
            'Packaging Material', 
            'Dispensing Equipment',
            'Reference Materials',
            'Services at Dispensing Area',
            'Patient Care',
            'Labelling',
            'Dispensing Log'
          ]
        )
      case 2:
        return renderAssessmentForm(
          'Prescribing Quality Assessment',
          <Assignment sx={{ mr: 1 }} />,
          'prescribingQuality',
          [
            'Rational Prescribing',
            'Diarrhoea Treatment Guidelines',
            'Cough/Cold Treatment Guidelines', 
            'Malaria Management Guidelines'
          ]
        )
      case 3:
        return renderAssessmentForm(
          'Stock Management Assessment',
          <Inventory sx={{ mr: 1 }} />,
          'stockManagement',
          [
            'Stock Cards Available',
            'Stock Cards Correctly Filled',
            'Physical Count Agreement',
            'Stock Book Usage',
            'AMC Calculation Accuracy'
          ]
        )
      case 4:
        return renderAssessmentForm(
          'Storage Management Assessment',
          <Storage sx={{ mr: 1 }} />,
          'storageManagement',
          [
            'Cleanliness',
            'Hygiene Facilities',
            'Storage System',
            'Storage Conditions',
            'Storage Practices',
            'One Facility-One Store Principle'
          ]
        )
      case 5:
        return renderAssessmentForm(
          'Ordering, Reporting & Traceability Assessment',
          <Assessment sx={{ mr: 1 }} />,
          'orderingReporting',
          [
            'Order Timeliness',
            'HMIS 105 Report Quality',
            'Document Filing',
            'Requisition System',
            'Supplier Traceability',
            'Store to Dispensing Traceability',
            'Patient Dispensing Traceability'
          ]
        )
      default:
        return <Typography>Unknown step</Typography>
    }
  }

  return (
    <Box>
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
          <Assignment sx={{ mr: 2, fontSize: 40 }} />
          SPARS Data Collection Tool
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
          Supervision Performance Assessment & Recognition Strategy - Medicines Management Supervision
        </Typography>
        
        <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {/* Overall Score Display */}
        <Card sx={{ mb: 3, bgcolor: 'primary.light', color: 'primary.contrastText' }}>
          <CardContent sx={{ textAlign: 'center' }}>
            <Typography variant="h6">
              Total Spider Graph Score: {calculateTotalScore()}/{getMaxTotalScore()}
            </Typography>
            <Typography variant="body2">
              {calculateTotalScore() >= getMaxTotalScore() * 0.8 ? 'Excellent Performance' :
               calculateTotalScore() >= getMaxTotalScore() * 0.6 ? 'Good Performance' :
               calculateTotalScore() >= getMaxTotalScore() * 0.4 ? 'Satisfactory Performance' : 'Needs Improvement'}
            </Typography>
          </CardContent>
        </Card>
      </Paper>

      {renderStepContent(activeStep)}

      {/* Navigation Buttons */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
        <Button
          disabled={activeStep === 0}
          onClick={handleBack}
          sx={{ mr: 1 }}
        >
          Back
        </Button>
        <Box>
          <Button
            variant="outlined"
            startIcon={<Save />}
            sx={{ mr: 1 }}
          >
            Save Draft
          </Button>
          <Button
            variant="outlined"
            startIcon={<Print />}
            sx={{ mr: 1 }}
          >
            Print Report
          </Button>
          {activeStep === steps.length - 1 ? (
            <Button
              variant="contained"
              startIcon={<Save />}
            >
              Submit Report
            </Button>
          ) : (
            <Button
              variant="contained"
              onClick={handleNext}
            >
              Next
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  )
}

export default SPARSDataCollectionForm
