import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
  HttpCode,
  HttpStatus
} from '@nestjs/common';
import { AdminsService } from './admins.service.js';
import { CreateAdminDto } from './dto/create-admin.dto.js';
import { UpdateAdminDto } from './dto/update-admin.dto.js';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
  ApiUnauthorizedResponse
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../../guards/jwt-auth.guard.js';
import { GetAdminsQueryDto } from './dto/get-admins-query.dto.js';
import { GetAllAdminsResponse } from './entities/get-all-admins.response.js';
import { CreateAdminResponse } from './entities/create-admin.response.js';
import { GetAdminByIdResponse } from './entities/get-admin-by-id.response.js';
import { UpdateAdminResponse } from './entities/update-admin.response.js';
import { DeleteAdminResponse } from './entities/delete-admin.response.js';

@ApiTags('Admin - Admins')
@ApiBearerAuth('access-token')
@ApiUnauthorizedResponse({
  description: 'Missing, invalid or expired JWT token'
})
@UseGuards(JwtAuthGuard)
@Controller('admins')
export class AdminsController {
  constructor(private readonly adminsService: AdminsService) {}

  @Get('get-all-admins')
  @ApiOperation({
    summary: 'List admin panel users with pagination and search'
  })
  @ApiOkResponse({
    type: GetAllAdminsResponse,
    description: 'Successfully fetched all admins'
  })
  @ApiBadRequestResponse({ description: 'Invalid query parameters' })
  findAll(@Query() query: GetAdminsQueryDto): Promise<GetAllAdminsResponse> {
    return this.adminsService.findAll(query);
  }

  @Post('create-admin')
  @ApiOperation({ summary: 'Create an admin panel user' })
  @ApiCreatedResponse({
    type: CreateAdminResponse,
    description: 'Successfully created admin user'
  })
  @ApiBadRequestResponse({ description: 'Payload validation failed' })
  @ApiConflictResponse({ description: 'Username is already taken' })
  create(@Body() createAdminDto: CreateAdminDto) {
    return this.adminsService.create(createAdminDto);
  }

  @Get('get-admin-by-id/:id')
  @ApiOperation({ summary: 'Fetch one user by id' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  @ApiOkResponse({
    type: GetAdminByIdResponse,
    description: 'Successfully fetched admin'
  })
  @ApiBadRequestResponse({ description: 'Invalid query parameters' })
  @ApiNotFoundResponse({ description: 'Admin not found' })
  findOne(@Param('id') id: string) {
    return this.adminsService.findOne(id);
  }

  @Patch('update-admin/:id')
  @ApiOperation({ summary: 'Update an admin (partial update)' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  @ApiOkResponse({
    type: UpdateAdminResponse,
    description: 'Successfully updated admin'
  })
  @ApiBadRequestResponse({
    description: 'Payload validation failed or id is not an integer'
  })
  @ApiNotFoundResponse({ description: 'Admin not found' })
  @ApiConflictResponse({ description: 'Username is already taken' })
  update(@Param('id') id: string, @Body() updateAdminDto: UpdateAdminDto) {
    return this.adminsService.update(id, updateAdminDto);
  }

  @Delete('delete-admin/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete an admin panel user by id' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  @ApiOkResponse({
    type: DeleteAdminResponse,
    description: 'Successfully deleted admin user'
  })
  @ApiBadRequestResponse({ description: 'id must be a string' })
  @ApiNotFoundResponse({ description: 'Admin not found' })
  remove(@Param('id') id: string) {
    return this.adminsService.remove(id);
  }
}
